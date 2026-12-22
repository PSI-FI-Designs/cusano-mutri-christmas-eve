#!/usr/bin/env python3
"""Bake a real SRTM relief grid and an albedo map for the Cusano Mutri journey.

Source tiles are Mapzen/Skadi copies of NASA SRTM 1 arc-second, already
downloaded to /tmp/dem. This script only reads them and writes app assets.
"""

from __future__ import annotations

import array
import gzip
import math
import struct
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
LAT0, LAT1 = 40.80, 41.56
LON0, LON1 = 14.26, 14.995
ROWS, COLS = 480, 340  # mesh, row 0 is south
TEX_H, TEX_W = 1500, 1100  # albedo, row 0 of the image is north

MARKERS = {
    "cusano": (41.3389, 14.5086),
    "falanghina": (41.102, 14.768),
    "taurasi": (40.9636, 14.8843),
    "benevento": (41.13, 14.78),
    "mutria": (41.44, 14.42),
}


def load_hgt(path: Path):
    raw = gzip.open(path, "rb").read()
    n = int(math.sqrt(len(raw) / 2))
    if n * n * 2 != len(raw):
        raise SystemExit(f"unexpected hgt size {path} {len(raw)}")
    vals = struct.unpack(">" + "h" * (n * n), raw)
    return n, vals


def fill_negatives(n: int, vals):
    """SRTM pits below sea level here are voids, not coastline. Fill from neighbors."""
    g = [float(v) if v >= 0 else None for v in vals]
    pending = [i for i, v in enumerate(g) if v is None]
    print(f"voids {len(pending)}", file=sys.stderr)
    for _ in range(16):
        if not pending:
            break
        nxt = []
        for i in pending:
            r, c = divmod(i, n)
            acc = []
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                rr, cc = r + dr, c + dc
                if 0 <= rr < n and 0 <= cc < n and g[rr * n + cc] is not None:
                    acc.append(g[rr * n + cc])
            if acc:
                g[i] = sum(acc) / len(acc)
            else:
                nxt.append(i)
        pending = nxt
    for i, v in enumerate(g):
        if v is None:
            g[i] = 90.0
    return g


N41, G41 = load_hgt(Path("/tmp/dem/N41E014.hgt.gz"))
N40, G40 = load_hgt(Path("/tmp/dem/N40E014.hgt.gz"))
G41 = fill_negatives(N41, G41)
G40 = fill_negatives(N40, G40)


def sample(lat: float, lon: float) -> float:
    if lat >= 41.0:
        grid, n, lat0 = G41, N41, 41.0
    else:
        grid, n, lat0 = G40, N40, 40.0
    lat = min(max(lat, lat0), lat0 + 1)
    lon = min(max(lon, 14.0), 15.0)
    rf = (lat0 + 1 - lat) * (n - 1)
    cf = (lon - 14.0) * (n - 1)
    r0 = max(0, min(n - 2, int(math.floor(rf))))
    c0 = max(0, min(n - 2, int(math.floor(cf))))
    tr, tc = rf - r0, cf - c0

    def at(r: int, c: int) -> float | None:
        v = grid[r * n + c]
        return None if v < -500 else float(v)

    a, b, c, d = at(r0, c0), at(r0, c0 + 1), at(r0 + 1, c0), at(r0 + 1, c0 + 1)
    known = [v for v in (a, b, c, d) if v is not None]
    if len(known) < 4:
        return sum(known) / len(known) if known else 80.0
    return (a * (1 - tc) + b * tc) * (1 - tr) + (c * (1 - tc) + d * tc) * tr


def ramp(elev: float) -> tuple[float, float, float]:
    stops = [
        (0, (92, 74, 56)),
        (120, (108, 86, 64)),
        (260, (124, 98, 70)),
        (460, (138, 112, 78)),
        (720, (122, 104, 74)),
        (1000, (150, 126, 94)),
        (1350, (182, 160, 128)),
        (1650, (214, 198, 174)),
        (2100, (232, 222, 206)),
    ]
    if elev <= stops[0][0]:
        return stops[0][1]
    for (e0, c0), (e1, c1) in zip(stops, stops[1:]):
        if elev <= e1:
            t = (elev - e0) / (e1 - e0)
            return tuple(c0[i] + (c1[i] - c0[i]) * t for i in range(3))
    return stops[-1][1]


def mix(a, b, t):
    return tuple(a[i] + (b[i] - a[i]) * t for i in range(3))


def build_mesh():
    vals = []
    for r in range(ROWS):
        lat = LAT0 + (LAT1 - LAT0) * r / (ROWS - 1)
        for c in range(COLS):
            lon = LON0 + (LON1 - LON0) * c / (COLS - 1)
            vals.append(int(round(min(4000.0, max(0.0, sample(lat, lon))))))
    # Gentle 3-tap so a single SRTM spike doesn't become a needle on the mesh.
    blurred = vals[:]
    for r in range(ROWS):
        for c in range(COLS):
            acc = 0.0
            w = 0.0
            for dr in (-1, 0, 1):
                for dc in (-1, 0, 1):
                    rr, cc = r + dr, c + dc
                    if rr < 0 or cc < 0 or rr >= ROWS or cc >= COLS:
                        continue
                    ww = 1.0 if dr or dc else 2.0
                    acc += vals[rr * COLS + cc] * ww
                    w += ww
            blurred[r * COLS + c] = int(round(acc / w))
    return blurred


def shade_texture():
    img = Image.new("RGB", (TEX_W, TEX_H))
    px = img.load()
    mid_lat = (LAT0 + LAT1) / 2
    km_per_lat = 111.32
    km_per_lon = 111.32 * math.cos(math.radians(mid_lat))
    d_lat = (LAT1 - LAT0) / (TEX_H - 1)
    d_lon = (LON1 - LON0) / (TEX_W - 1)
    step_m_x = d_lon * km_per_lon * 1000
    step_m_y = d_lat * km_per_lat * 1000
    alt = math.radians(32)
    az = math.radians(225)  # light arrives from the southwest

    for y in range(TEX_H):
        lat = LAT1 - (LAT1 - LAT0) * y / (TEX_H - 1)
        south = (LAT1 - lat) / (LAT1 - LAT0)
        for x in range(TEX_W):
            lon = LON0 + (LON1 - LON0) * x / (TEX_W - 1)
            e = sample(lat, lon)
            eL = sample(lat, lon - d_lon)
            eR = sample(lat, lon + d_lon)
            eD = sample(lat - d_lat, lon)
            eU = sample(lat + d_lat, lon)
            dx = (eR - eL) / (2 * step_m_x)  # rise / run, +east
            dy = (eU - eD) / (2 * step_m_y)  # +north
            slope = math.atan(math.hypot(dx, dy))
            aspect = math.atan2(dx, dy)  # 0 north, +east
            hs = math.sin(alt) * math.cos(slope) + math.cos(alt) * math.sin(slope) * math.cos(az - aspect)
            hs = max(-0.15, min(1.0, hs))

            col = ramp(e)
            # Olive on the southern vineyard shoulders, stone on the Matese.
            if 160 < e < 700 and south > 0.38 and slope < 0.55:
                olive = (86, 92, 58)
                band = 1 - abs(e - 380) / 320
                col = mix(col, olive, max(0, band) * 0.42 * min(1, (south - 0.38) / 0.4))
            if e > 550 and south < 0.45:
                forest = (62, 68, 46)
                col = mix(col, forest, 0.28 * (1 - south))
            if slope > 0.42:
                rock = (120, 104, 86)
                col = mix(col, rock, min(0.55, (slope - 0.42) * 0.7))

            # Valley haze: warm dust settled low.
            if e < 260:
                haze = (112, 90, 74)
                col = mix(col, haze, (260 - e) / 260 * 0.22)

            light = 0.80 + 0.36 * hs
            col = tuple(max(0, min(255, int(ch * light))) for ch in col)

            grad = math.hypot(eR - eL, eU - eD) / 2  # meters per texel
            def strength(interval: float, width: float) -> float:
                dist_m = abs(e - round(e / interval) * interval)
                dist_px = dist_m / (grad + 0.001)
                if dist_px >= width:
                    return 0.0
                return 1 - dist_px / width

            s500 = strength(500, 1.35)
            s100 = strength(100, 1.05)
            lum = 0.3 * col[0] + 0.59 * col[1] + 0.11 * col[2]
            if s500 > 0.05:
                line = (214, 184, 132) if lum < 110 else (78, 54, 34)
                col = tuple(int(col[i] + (line[i] - col[i]) * 0.72 * s500) for i in range(3))
            elif s100 > 0.05:
                line = (176, 146, 104) if lum < 100 else (64, 46, 32)
                col = tuple(int(col[i] + (line[i] - col[i]) * 0.42 * s100) for i in range(3))

            # Warm the whole sheet so it belongs to the twilight.
            col = (
                max(0, min(255, int(col[0] * 1.06 + 6))),
                max(0, min(255, int(col[1] * 0.98 + 2))),
                max(0, min(255, int(col[2] * 0.90))),
            )
            px[x, y] = col
        if y % 250 == 0:
            print(f"albedo {y}/{TEX_H}", file=sys.stderr)
    return img


def main():
    mesh = build_mesh()
    out_bin = ROOT / "public" / "dem.bin"
    arr = array.array("H", mesh)
    if sys.byteorder != "little":
        arr.byteswap()
    out_bin.write_bytes(arr.tobytes())

    mesh_only = "--mesh-only" in sys.argv
    if mesh_only and (ROOT / "public" / "albedo.webp").exists():
        print("keeping albedo.webp", file=sys.stderr)
    else:
        img = shade_texture()
        img.save(ROOT / "public" / "albedo.webp", quality=82, method=6)
    png = ROOT / "public" / "albedo.png"
    if png.exists():
        png.unlink()
    if not mesh_only:
        preview = img.copy()
        drw_px = preview.load()

        def dot(lat, lon, rgb, rad=7):
            x = int(round((lon - LON0) / (LON1 - LON0) * (TEX_W - 1)))
            y = int(round((LAT1 - lat) / (LAT1 - LAT0) * (TEX_H - 1)))
            for yy in range(y - rad, y + rad + 1):
                for xx in range(x - rad, x + rad + 1):
                    if 0 <= xx < TEX_W and 0 <= yy < TEX_H and (xx - x) ** 2 + (yy - y) ** 2 <= rad * rad:
                        drw_px[xx, yy] = rgb

        dot(*MARKERS["cusano"], (224, 176, 84), 8)
        dot(*MARKERS["falanghina"], (240, 216, 160), 7)
        dot(*MARKERS["taurasi"], (154, 48, 60), 8)
        preview.save("/tmp/dem/albedo-preview.png", optimize=True)

    meta = ROOT / "src" / "terrain-meta.js"
    meta.write_text(
        "\n".join(
            [
                "// Generated by scripts/build_terrain.py — do not edit.",
                "export const TERRAIN = {",
                f"  lat0: {LAT0},",
                f"  lat1: {LAT1},",
                f"  lon0: {LON0},",
                f"  lon1: {LON1},",
                f"  rows: {ROWS},",
                f"  cols: {COLS},",
                "};",
                "",
            ]
        )
    )

    print("mesh bytes", out_bin.stat().st_size)
    print("albedo bytes", (ROOT / "public" / "albedo.webp").stat().st_size)
    print("elev range", min(mesh), max(mesh))
    for name, (lat, lon) in MARKERS.items():
        c = (lon - LON0) / (LON1 - LON0) * (COLS - 1)
        r = (lat - LAT0) / (LAT1 - LAT0) * (ROWS - 1)
        r0, c0 = int(r), int(c)
        print(f"{name:12} srtm {sample(lat, lon):7.1f}  mesh-cell {mesh[r0 * COLS + c0]}")

    # Clearance along the two gift arcs.
    pairs = [("cusano", "falanghina"), ("falanghina", "taurasi"), ("cusano", "taurasi")]
    for a, b in pairs:
        la, loa = MARKERS[a]
        lb, lob = MARKERS[b]
        hi = 0
        where = None
        for i in range(1, 40):
            t = i / 40
            lat = la + (lb - la) * t
            lon = loa + (lob - loa) * t
            e = sample(lat, lon)
            if e > hi:
                hi = e
                where = (lat, lon, t)
        print(f"path {a}->{b} max {hi:.0f}m at t={where[2]:.2f} {where[0]:.3f},{where[1]:.3f}")


if __name__ == "__main__":
    main()
