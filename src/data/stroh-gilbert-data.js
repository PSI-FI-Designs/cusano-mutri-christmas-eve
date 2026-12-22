export const strohGilbertConfig = {
  defaultBranch: "stroh",
  branches: {
    stroh: {
      tabLabel: "Stroh / DiBiase",
      treeTitle: "Stroh & DiBiase Ancestry · 6 Generations",
      rootId: "stroh-siblings",
      defaultSelectedId: "b1",
      historyHighlights: [
        {
          era: "1777",
          confidence: "tradition",
          title: "Breakfast for General Washington at Brandywine",
          text: "According to the 1906 Wyoming Valley family sketch, Christina Strauss was visiting a friend near Lancaster on the morning of the Battle of Brandywine and helped cook and serve breakfast for General George Washington.",
          personId: "christina-strauss",
          personLabel: "Christina Strauss"
        },
        {
          era: "1776 – 1782",
          confidence: "tradition",
          title: "Revolutionary War & the Battle of Trenton Tradition",
          text: "The 1906 county history preserves family tradition that Henry (Heinrich) Stroh fought in the Revolutionary War and was wounded at Trenton. Northampton County militia rolls list a “Henery Strows” in 1780–1782, though primary records have not yet proven that he is the same man.",
          personId: "henry-stroh",
          personLabel: "Henry (Heinrich) Stroh"
        },
        {
          era: "1839",
          confidence: "county",
          title: "The Old Forty Fort Tavern & the War of 1812",
          text: "Henry Stroh (1792–1851)—a War of 1812 sergeant, fellow miller, and likely older brother of Peter Stroh—bought the riverbank Forty Fort Tavern beside “The Raft and Ark Eddy” on the Susquehanna in 1839. His widow Margaret ran it for years, and their son Henry fought in the Civil War and served nearly 20 years as sexton of the Forty Fort Cemetery.",
          personId: "peter-stroh",
          personLabel: "Peter Stroh"
        },
        {
          era: "1862 – 1946",
          confidence: "verified",
          title: "Three Consecutive Generations of U.S. Military Service",
          text: "Amos Stroh served as a private in Company H, 19th Pennsylvania Militia, in 1862. His grandson Louis Stroh served in the U.S. Navy in World War I, and Louis's son William Francis Stroh I served with the 200th General Hospital in France in World War II.",
          personId: "b1",
          personLabel: "William Francis Stroh I",
          link: { href: "../b1/", label: "WWII morning-report history →" }
        },
        {
          era: "1913",
          confidence: "verified",
          title: "From Cusano Mutri, Italy to Bristol, Connecticut",
          text: "Born in Cusano Mutri, a mountain town in the Matese range of Campania, Tomaso DiBiase arrived in New York on 11 June 1913 aboard the steamship Berlin. He settled in Bristol, Connecticut, bringing the family's roots from the Matese Mountains to central Connecticut.",
          personId: "tomaso-dibiase",
          personLabel: "Tomaso DiBiase"
        },
        {
          era: "September 1862",
          confidence: "verified",
          title: "Amos Stroh & Pennsylvania's Antietam Emergency Militia",
          text: "In September 1862, as Confederate forces under Robert E. Lee invaded Maryland, Pennsylvania's governor called out the state militia, and thousands of militiamen were sent toward Hagerstown and Chambersburg. Amos Stroh answered that emergency call as a private in Company H, 19th Pennsylvania Militia; after the Union victory at Antietam and Lee's retreat across the Potomac, the emergency regiments were sent home.",
          personId: "amos-stroh",
          personLabel: "Amos Stroh"
        },
        {
          era: "1775 – 1910s",
          confidence: "published",
          title: "The Pittston Anthracite Coal Era",
          text: "Pittston sits in the heart of Pennsylvania's anthracite coal region, where the first mine was opened nearby in 1775, and grew into a rail and canal center for moving coal. The Stroh, McDonnell, and McNamara families lived in this coal country: in 1910 Louis Stroh worked as a coal-mine car runner in nearby Olyphant, and Frank McDonnell is recorded as an engineer in Pittston.",
          personId: "frank-mcdonnell",
          personLabel: "Frank McDonnell"
        },
        {
          era: "Medieval – today",
          confidence: "published",
          title: "Cusano Mutri, One of Italy's Most Beautiful Villages",
          text: "Cusano Mutri, the DiBiase hometown in the Matese Mountains, is recognized among I Borghi più belli d'Italia, Italy's association of the most beautiful villages. The area was settled in pre-Roman times by the Samnite Pentri, and the village still keeps its medieval layout of narrow, winding streets, stone houses, and Baroque palazzi.",
          personId: "tomaso-dibiase",
          personLabel: "Tomaso DiBiase"
        }
      ],
      people: {
        "stroh-siblings": {
          id: "stroh-siblings",
          name: "William, Sandy & Scott",
          shortName: "William · Sandy · Scott",
          generationLabel: "Starting generation",
          relationLabel: "Stroh / DiBiase branch",
          living: true,
          livingNote: "Living · Names only",
          fatherId: "b1",
          motherId: "susan-dibiase",
          bio: [
            "Children of William Francis Stroh I and Susan DiBiase Stroh. From here the pedigree traces upward through the Stroh and McDonnell lines of northeastern Pennsylvania and Brooklyn, and the DiBiase and Manca roots of Cusano Mutri, Italy, and Bristol, Connecticut.",
            "Living family members are listed by name only."
          ]
        },
        b1: {
          id: "b1",
          name: "William Francis Stroh I",
          shortName: "William Francis Stroh I",
          generationLabel: "Parents",
          relationLabel: "Paternal grandfather",
          years: "1924 – 1979",
          datesLine: "10 January 1924 – 8 September 1979",
          shortPlace: "Olyphant, PA → Brooklyn & Bristol, CT",
          birth: "10 January 1924 · Olyphant, Lackawanna County, Pennsylvania",
          death: "8 September 1979 · Connecticut",
          burial: "Saint Joseph Cemetery, Bristol, Connecticut",
          confidence: "verified",
          military: true,
          militaryBadge: "WWII · U.S. Army Medical Dept.",
          spouseId: "susan-dibiase",
          fatherId: "louis-stroh",
          motherId: "may-mcdonnell",
          bio: [
            "Born in Olyphant, Pennsylvania, and raised in Brooklyn, New York, William Francis Stroh I enlisted in the U.S. Army in 1943 and served in the Army Medical Department with the 200th General Hospital in the European Theater. He was the third consecutive generation of Stroh men to serve in the U.S. military, following his father Louis in WWI and his great-grandfather Amos in the Civil War.",
            "After the war he settled in Connecticut with his wife, Susan DiBiase Stroh. Family members remember his quiet faith and the Bible he kept by his bedside."
          ],
          highlight: {
            label: "Three generations of service · WWII morning reports",
            text: "U.S. Army morning reports trace William Francis Stroh I from Camp Ellis, Illinois, to the 200th General Hospital in France, including March 1945 duty at Soissons.",
            link: {
              href: "../b1/",
              label: "Read the full WWII morning-report history →"
            }
          },
          sources: [
            "U.S. Army Morning Reports (200th General Hospital, 1944–1945)",
            "NARA WWII Army Enlistment Records",
            "Connecticut Death Index",
            "Find a Grave #54943368 (St. Joseph Cemetery, Bristol)"
          ]
        },
        "susan-dibiase": {
          id: "susan-dibiase",
          name: "Susan DiBiase Stroh",
          shortName: "Susan DiBiase Stroh",
          generationLabel: "Parents",
          relationLabel: "Paternal grandmother",
          years: "1927 – 2009",
          datesLine: "1927 – 24 September 2009",
          shortPlace: "Bristol & Waterbury, CT",
          birth: "1927 · Connecticut",
          death: "24 September 2009 · Waterbury, Connecticut",
          burial: "Saint Joseph Cemetery, Bristol, Connecticut",
          confidence: "verified",
          spouseId: "b1",
          fatherId: "tomaso-dibiase",
          motherId: "mary-manca",
          bio: [
            "Daughter of Italian immigrants Tomaso DiBiase and Mary G. Manca, Susan DiBiase Stroh carried her family's southern Italian table and traditions forward in Bristol and Waterbury, Connecticut.",
            "Her family recipes—including her Thanksgiving turkey and gravy, meatballs, and sausage—remain treasured heirlooms passed down in the family."
          ],
          highlight: {
            label: "DiBiase family roots",
            text: "Susan's father came from Cusano Mutri, a stone mountain village in the Matese mountains of Benevento, Campania, Italy—the inspiration for the family's Christmas Eve toast.",
            link: {
              href: "../",
              label: "Explore the Cusano Mutri Christmas Eve map →"
            }
          },
          sources: [
            "Connecticut Death Index (24 Sep 2009, Waterbury)",
            "Find a Grave (Saint Joseph Cemetery, Bristol)",
            "Family records & oral history"
          ]
        },
        "louis-stroh": {
          id: "louis-stroh",
          name: "Louis Stroh",
          shortName: "Louis Stroh",
          generationLabel: "Grandparents",
          relationLabel: "Great-grandfather",
          years: "1889 – 1944",
          datesLine: "1 April 1889 – 5 December 1944",
          shortPlace: "Pittston, PA → Brooklyn & Kingston, NY",
          birth: "1 April 1889 · Pittston, Luzerne County, Pennsylvania",
          death: "5 December 1944 · New York",
          burial: "Long Island National Cemetery, Farmingdale, NY (Sec. L, Site 21588)",
          marriage: "3 September 1922 · St. Francis de Chantal Church, Brooklyn, NY",
          occupation: "Coal-mine car runner (1910); electrician (1922)",
          confidence: "verified",
          military: true,
          militaryBadge: "WWI · U.S. Navy Fireman 2c",
          spouseId: "may-mcdonnell",
          fatherId: "william-g-stroh",
          motherId: "ellen-mcnamara",
          bio: [
            "Born in Pittston, Pennsylvania, Louis Stroh lived in Queens as a boy in 1900 and worked as a coal-mine car runner in Olyphant, Pennsylvania, in 1910. During World War I he served in the U.S. Navy as a Fireman 2nd Class.",
            "By September 1922 he was working as an electrician when he married Mae McDonnell at St. Francis de Chantal Church in Brooklyn. His 1942 WWII draft registration places him in Kingston, New York; he is buried at Long Island National Cemetery."
          ],
          sources: [
            "NYC Marriage Certificate #10497 (3 Sep 1922, Brooklyn)",
            "1900 Queens NY & 1910 Olyphant PA U.S. Censuses",
            "U.S. Veterans' Gravesites (Long Island National Cemetery)",
            "1942 U.S. WWII Draft Registration"
          ]
        },
        "may-mcdonnell": {
          id: "may-mcdonnell",
          name: "May (Mae) McDonnell",
          shortName: "May (Mae) McDonnell",
          generationLabel: "Grandparents",
          relationLabel: "Great-grandmother",
          years: "c. 1902 – 1971",
          datesLine: "c. 1902–1903 – 1971",
          shortPlace: "Scranton, PA → Brooklyn, NY",
          birth: "c. 1902–1903 · Scranton, Lackawanna County, Pennsylvania",
          death: "1971",
          marriage: "3 September 1922 · St. Francis de Chantal Church, Brooklyn, NY",
          confidence: "verified",
          spouseId: "louis-stroh",
          fatherId: "frank-mcdonnell",
          motherId: "loretta-callahan",
          bio: [
            "Daughter of Frank McDonnell and Loretta Callahan, May (recorded as Mae on her marriage record) grew up in Pittston, Pennsylvania, where she appears with her parents in the 1910 U.S. Census.",
            "Her original 1922 Brooklyn marriage certificate confirms she was born in Scranton, Pennsylvania—settling an older family-tree error that had listed Montana."
          ],
          sources: [
            "NYC Marriage Certificate #10497 (3 Sep 1922, Brooklyn)",
            "1910 U.S. Census (Pittston, Luzerne County, PA)"
          ]
        },
        "tomaso-dibiase": {
          id: "tomaso-dibiase",
          name: "Tomaso DiBiase",
          shortName: "Tomaso DiBiase",
          generationLabel: "Grandparents",
          relationLabel: "Great-grandfather",
          years: "1876 – 1942",
          datesLine: "22 December 1876 – 19 August 1942",
          shortPlace: "Cusano Mutri, Italy → Bristol, CT",
          birth: "22 December 1876 · Cusano Mutri, Benevento, Campania, Italy",
          death: "19 August 1942 · Bristol, Connecticut",
          confidence: "verified",
          spouseId: "mary-manca",
          bio: [
            "Born in Cusano Mutri, a mountain town in the Matese range of Campania, Italy, Tomaso DiBiase emigrated to the United States, arriving in New York on 11 June 1913 aboard the steamship Berlin.",
            "He settled in Bristol, Connecticut, where he and his wife Mary raised their family and where he lived until his passing in August 1942."
          ],
          highlight: {
            label: "From the Matese mountains to Bristol",
            text: "Cusano Mutri sits at about 450 meters elevation in the province of Benevento, near Pontelandolfo, Pietraroja, and San Lorenzello—recognized among Italy's most historic hill towns."
          },
          sources: [
            "New York Passenger Arrival List (SS Berlin, 11 Jun 1913)",
            "U.S. WWI Draft Registration",
            "1930 & 1940 U.S. Censuses (Bristol, CT)",
            "Connecticut Death Index (19 Aug 1942, Bristol)"
          ]
        },
        "mary-manca": {
          id: "mary-manca",
          name: "Mary G. Manca",
          shortName: "Mary G. Manca",
          generationLabel: "Grandparents",
          relationLabel: "Great-grandmother",
          years: "1894 – 1967",
          datesLine: "12 September 1894 – 31 August 1967",
          shortPlace: "Italy → Bristol, CT",
          birth: "12 September 1894 · Italy",
          death: "31 August 1967 · Bristol, Connecticut",
          confidence: "verified",
          spouseId: "tomaso-dibiase",
          bio: [
            "Born in Italy, Mary lived in Bristol, Connecticut, with Tomaso DiBiase across the 1920, 1930, and 1940 U.S. Censuses, raising Susan and their family in the heart of central Connecticut's Italian American community."
          ],
          sources: [
            "1920, 1930 & 1940 U.S. Censuses (Bristol, CT)",
            "Connecticut Death Index (31 Aug 1967, Bristol)",
            "Obituary & family records"
          ]
        },
        "william-g-stroh": {
          id: "william-g-stroh",
          name: "William G. Stroh",
          shortName: "William G. Stroh",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandfather",
          years: "c. 1858 – 1907",
          datesLine: "c. 1858/1860 – 17 July 1907",
          shortPlace: "Pittston, PA → Brooklyn, NY",
          birth: "c. 1858–1860 · Pittston, Luzerne County, Pennsylvania",
          death: "17 July 1907 · Brooklyn (Kings County), New York",
          burial: "West Pittston, Pennsylvania",
          occupation: "Carpenter & wagonmaker",
          confidence: "verified",
          spouseId: "ellen-mcnamara",
          fatherId: "amos-stroh",
          motherId: "elizabeth-drum",
          bio: [
            "Son of Amos Stroh and Elizabeth Drum, William G. Stroh grew up in Pittston and West Pittston, Pennsylvania, appearing in his parents' household in the 1860, 1870, and 1880 U.S. Censuses.",
            "Trained as a wagonmaker and carpenter like his father, he later moved with his family to Brooklyn, New York, where he died in July 1907; his body was returned to West Pittston for burial."
          ],
          sources: [
            "1860, 1870 & 1880 U.S. Censuses (Pittston / West Pittston, PA)",
            "NYC Death Certificate #14367 (17 Jul 1907, Kings County)"
          ]
        },
        "ellen-mcnamara": {
          id: "ellen-mcnamara",
          name: "Ellen (Helen) McNamara",
          shortName: "Ellen McNamara",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandmother",
          years: "Ireland – 1922",
          datesLine: "Born in Ireland (arr. c. 1878–1879) – 5 November 1922",
          shortPlace: "Ireland → Olyphant, PA",
          birth: "Ireland (immigrated c. 1878–1879)",
          death: "5 November 1922 · Olyphant, Lackawanna County, Pennsylvania",
          confidence: "verified",
          spouseId: "william-g-stroh",
          fatherId: "michael-mcnamara",
          bio: [
            "Born in Ireland, Ellen (also recorded as Helen) McNamara immigrated to the United States around 1878–1879 and married William G. Stroh.",
            "After William's passing in Brooklyn, she returned to northeastern Pennsylvania and died in Olyphant on 5 November 1922. Her father was Michael McNamara."
          ],
          sources: [
            "Pennsylvania Death Certificate (5 Nov 1922, Olyphant)",
            "1900 Queens NY & 1910 Olyphant PA U.S. Censuses"
          ]
        },
        "michael-mcnamara": {
          id: "michael-mcnamara",
          name: "Michael McNamara",
          shortName: "Michael McNamara",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandfather",
          years: "d. 1912",
          datesLine: "Died 1 February 1912",
          shortPlace: "Pittston Twp., PA",
          death: "1 February 1912 · Pittston Township, Luzerne County, Pennsylvania",
          confidence: "verified",
          bio: [
            "Father of Ellen (Helen) McNamara. Confirmed through Pennsylvania death records in Pittston Township, Luzerne County."
          ],
          sources: [
            "Pennsylvania Death Record (1 Feb 1912, Pittston Twp.)",
            "Daughter Ellen's Pennsylvania Death Certificate"
          ]
        },
        "frank-mcdonnell": {
          id: "frank-mcdonnell",
          name: "Frank A. McDonnell",
          shortName: "Frank A. McDonnell",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandfather",
          years: "c. 1875 – 1913",
          datesLine: "1875/1877 – 2 July 1913",
          shortPlace: "Pittston, PA",
          birth: "c. 1875–1877 · Pennsylvania",
          death: "2 July 1913 · Pittston, Luzerne County, Pennsylvania",
          burial: "St. John the Evangelist Cemetery, Pittston, PA",
          occupation: "Engineer",
          confidence: "verified",
          spouseId: "loretta-callahan",
          bio: [
            "An engineer in Pittston, Pennsylvania, Frank A. McDonnell was the father of May (Mae) McDonnell and the namesake behind the middle name 'Francis' carried down through the Stroh line.",
            "He appears with his wife Loretta and daughter May in the 1910 Pittston census and is buried at St. John the Evangelist Cemetery in Pittston."
          ],
          sources: [
            "1910 U.S. Census (Pittston, PA)",
            "Pennsylvania Death & Burial Records (St. John the Evangelist, 1913)"
          ]
        },
        "loretta-callahan": {
          id: "loretta-callahan",
          name: "Loretta Callahan",
          shortName: "Loretta Callahan",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandmother",
          years: "1878 – 1933",
          datesLine: "1878 – 16 January 1933",
          shortPlace: "Pittston, PA → Brooklyn, NY",
          birth: "1878 · Pennsylvania",
          death: "16 January 1933 · Brooklyn, New York",
          burial: "Pittston, Pennsylvania",
          confidence: "verified",
          spouseId: "frank-mcdonnell",
          bio: [
            "Mother of May (Mae) McDonnell. After Frank McDonnell's death in 1913, Loretta later moved to Brooklyn, New York, where she remarried William Coyne in 1922.",
            "She passed away in Brooklyn on 16 January 1933 and was brought back to Pittston, Pennsylvania, for burial."
          ],
          sources: [
            "1910 U.S. Census (Pittston, PA)",
            "NYC Death Record (16 Jan 1933, Brooklyn)"
          ]
        },
        "amos-stroh": {
          id: "amos-stroh",
          name: "Amos Stroh",
          shortName: "Amos Stroh",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandfather",
          years: "1827 – 1898",
          datesLine: "7 September 1827 – 31 October 1898",
          shortPlace: "Gilbert & Pittston, PA",
          birth: "7 September 1827 (baptized 28 Oct 1827, Salem UCC, Gilbert, PA)",
          death: "31 October 1898 · Pittston, Luzerne County, Pennsylvania",
          occupation: "Wagonmaker",
          confidence: "verified",
          military: true,
          militaryBadge: "Civil War · 19th PA Militia",
          spouseId: "elizabeth-drum",
          fatherId: "peter-stroh",
          motherId: "julianna-neuhart",
          bio: [
            "Baptized at Salem United Church of Christ in Gilbert, Pennsylvania, Amos Stroh was a wagonmaker in Pittston and West Pittston across the 1850–1880 censuses.",
            "In September 1862 he answered Pennsylvania's emergency call during the Antietam campaign, serving as a Private in Company H, 19th Pennsylvania Militia—beginning three consecutive generations of Stroh military service."
          ],
          highlight: {
            label: "Civil War service",
            text: "Private, Company H, 19th Regiment Pennsylvania Militia (1862). His son's and grandchildren's records link him cleanly to both his parents Peter & Julianna and his wife Elizabeth Drum."
          },
          sources: [
            "Salem UCC Baptismal Register (28 Oct 1827, Gilbert, PA)",
            "Pennsylvania Civil War Militia Rolls (Co. H, 19th PA Militia, 1862)",
            "1850–1880 U.S. Censuses (Pittston / West Pittston, PA)",
            "Wilkes-Barre Times mortuary notice (31 Oct 1898)"
          ]
        },
        "elizabeth-drum": {
          id: "elizabeth-drum",
          name: "Elizabeth Drum",
          shortName: "Elizabeth Drum",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandmother",
          years: "b. c. 1828",
          datesLine: "Born c. 1828 · New Jersey",
          shortPlace: "New Jersey → Pittston, PA",
          birth: "c. 1828 · New Jersey",
          confidence: "verified",
          spouseId: "amos-stroh",
          bio: [
            "Born in New Jersey, Elizabeth Drum married Amos Stroh and raised their large family in Pittston and West Pittston, Pennsylvania. Her maiden name is confirmed on her children's Pennsylvania death certificates."
          ],
          sources: [
            "Children's Pennsylvania Death Certificates",
            "1850–1880 U.S. Censuses (Pittston, PA)"
          ]
        },
        "peter-stroh": {
          id: "peter-stroh",
          name: "Peter Stroh",
          shortName: "Peter Stroh",
          generationLabel: "3× Great-grandparents",
          relationLabel: "4× Great-grandfather",
          years: "1805 – 1840",
          datesLine: "20 November 1805 – October 1840",
          shortPlace: "Berks Co. → Wilkes-Barre, PA",
          birth: "20 November 1805 · Berks County / Hamilton Twp., Pennsylvania",
          death: "October 1840 · Forty Fort / Wilkes-Barre, Luzerne County, PA",
          occupation: "Miller",
          confidence: "published",
          spouseId: "julianna-neuhart",
          fatherId: "henry-stroh",
          motherId: "christina-strauss",
          bio: [
            "Youngest son of Henry Stroh and Christina Strauss, Peter Stroh followed his brothers into the milling trade, moving to Luzerne County in 1825 and operating mills at Tuttle's Mill, Ross' Mill, and Wilkes-Barre.",
            "In October 1840, Peter and one of his young sons, John, tragically drowned while crossing the Susquehanna River near Wilkes-Barre."
          ],
          highlight: {
            label: "The Forty Fort Tavern · Likely Older Brother Henry Stroh (1792–1851)",
            text: "Luzerne County histories (1885 and 1929) tie Henry Stroh (b. Feb 20, 1792 at Chestnut Hill near Stroudsburg, d. Nov 21, 1851) to mother Christina Strauss—making him very likely Peter's older brother (pending primary baptism or probate confirmation). A War of 1812 sergeant and fellow miller, Henry bought the historic riverbank Forty Fort Tavern beside 'The Raft and Ark Eddy' on the Susquehanna in 1839, one year before Peter's death in Forty Fort. After Henry died, his widow Margaret (Kridler) Stroh kept running the tavern for years, and their son Henry (1842–1892), a Civil War veteran, served nearly 20 years as sexton of the Forty Fort Cemetery."
          },
          sources: [
            "Salem UCC Baptismal Register (son Amos, 1827)",
            "Hayden, Hand & Jordan, Wyoming & Lackawanna Valleys, vol. II (1906), p. 395",
            "Kulp, Families of the Wyoming Valley, vol. II (1885) & Brewster, History of Kingston Twp. (1929), p. 309",
            "Forty Fort Cemetery records"
          ]
        },
        "julianna-neuhart": {
          id: "julianna-neuhart",
          name: "Julianna Neuhart",
          shortName: "Julianna Neuhart",
          generationLabel: "3× Great-grandparents",
          relationLabel: "4× Great-grandmother",
          years: "1805 – 1859/60",
          datesLine: "1805 – July 1859/1860",
          shortPlace: "Stroudsburg & Luzerne Co., PA",
          birth: "1805 · Stroudsburg, Monroe County, Pennsylvania",
          death: "July 1859/1860 (some compiled records cite 1873 probate)",
          confidence: "published",
          spouseId: "peter-stroh",
          bio: [
            "Recorded as Julia Neyhart or Julianna Neuhart, she was a native of Stroudsburg, Monroe County, Pennsylvania. Together with Peter Stroh she raised six children to adulthood in the Wyoming Valley."
          ],
          sources: [
            "Salem UCC Baptismal Register (son Amos, 1827)",
            "Hayden, Hand & Jordan, Wyoming & Lackawanna Valleys, vol. II (1906), p. 395"
          ]
        },
        "henry-stroh": {
          id: "henry-stroh",
          name: "Henry (Heinrich) Stroh",
          shortName: "Henry Stroh",
          generationLabel: "4× Great-grandparents",
          relationLabel: "5× Great-grandfather",
          years: "c. 1761 – 1825",
          datesLine: "c. 1761 – 1825 (Northampton Co. probate)",
          shortPlace: "Berks & Northampton Co., PA",
          birth: "c. 1761",
          death: "1825 (Northampton County probate; some cemetery compilations list 1850)",
          occupation: "Sawmill owner & farmer",
          confidence: "verified",
          spouseId: "christina-strauss",
          bio: [
            "Earliest documented ancestor on the Stroh line. Henry (Heinrich) Stroh appears in the 1790 U.S. Census in Hereford Township, Berks County, and in the 1800 U.S. Census in Upper Milford Township, Northampton County, Pennsylvania, with an 1825 Northampton County probate record.",
            "His sons were all millers who moved north to Luzerne County in 1825 to operate George Hollenback's mill."
          ],
          highlight: {
            label: "Family tradition (1906 county history)",
            text: "The 1906 Genealogical and Family History of the Wyoming and Lackawanna Valleys records family tradition that Henry's father, David Stroh, immigrated from Germany in 1742 and settled in New Jersey, and that Henry fought in the Revolutionary War and was wounded at the Battle of Trenton. (Militia rolls list a 'Henery Strows' in Northampton County in 1780–1782, though primary records have not yet proven the link.)"
          },
          sources: [
            "1790 U.S. Census (Hereford Twp., Berks Co., PA)",
            "1800 U.S. Census (Upper Milford, Northampton Co., PA)",
            "1825 Northampton County Probate Record",
            "Hayden, Hand & Jordan, Wyoming & Lackawanna Valleys, vol. II (1906), p. 395"
          ]
        },
        "christina-strauss": {
          id: "christina-strauss",
          name: "Christina E. Strauss",
          shortName: "Christina Strauss",
          generationLabel: "4× Great-grandparents",
          relationLabel: "5× Great-grandmother",
          years: "c. 1760 – 1850",
          datesLine: "c. 1760/1761 – 1850",
          shortPlace: "Germany → Bethlehem & Luzerne Co., PA",
          birth: "c. 1760–1761 · Germany (brought to America c. 1765)",
          death: "1850 · Luzerne County, Pennsylvania",
          burial: "Forty Fort Cemetery, Luzerne County, PA",
          confidence: "published",
          spouseId: "henry-stroh",
          bio: [
            "Born in Germany and brought to Pennsylvania as a young child around 1765, Christina Strauss grew up near Bethlehem in Northampton County before marrying Henry Stroh."
          ],
          highlight: {
            label: "Family tradition (1906 county history)",
            text: "According to the 1906 Wyoming Valley family sketch, Christina was visiting a friend near Lancaster on the morning of the Battle of Brandywine and helped cook and serve breakfast for General George Washington."
          },
          sources: [
            "Hayden, Hand & Jordan, Wyoming & Lackawanna Valleys, vol. II (1906), p. 395",
            "Find a Grave #106137468 (Forty Fort Cemetery)"
          ]
        }
      }
    },

    gilbert: {
      tabLabel: "Gilbert / Ouellette",
      treeTitle: "Gilbert & Ouellette Ancestry · 5 Generations",
      rootId: "gilbert-siblings",
      defaultSelectedId: "donald-gilbert",
      historyHighlights: [
        {
          era: "1954 – 1956",
          confidence: "verified",
          title: "Korean War Army Service",
          text: "Born in Waterbury to French Canadian immigrants Valère and Augustine Gilbert, Donald Claude Gilbert served in the U.S. Army during the Korean War era from 1954 to 1956. He married Bernadette Ouellette in Waterbury, Connecticut, on 5 September 1959.",
          personId: "donald-gilbert",
          personLabel: "Donald Claude Gilbert"
        },
        {
          era: "1925",
          confidence: "verified",
          title: "The Quebec-to-New England Migration",
          text: "Valère and Augustine Gilbert, married in Saint-Joseph-de-Beauce in 1922, crossed into the United States at Newport, Vermont, in December 1925 and settled in Waterbury, Connecticut. Their move was part of the historic French Canadian migration into Connecticut's industrial cities.",
          personId: "valere-gilbert",
          personLabel: "Valère Gilbert"
        },
        {
          era: "1870s – 1920s",
          confidence: "verified",
          title: "Madawaska & Lac Baker Borderland Roots",
          text: "Blacksmith Joseph Edmond Ouellette married Marie Émilie Beaulieu, one of 18 children, in Lac Baker, New Brunswick, on 7 June 1922. The Ouellet and Beaulieu lines spanned the French Canadian borderland of Lac Baker, New Brunswick, and Sainte-Luce, Maine, across the St. John River.",
          personId: "edmond-ouellette",
          personLabel: "Edmond Ouellette"
        },
        {
          era: "1741",
          confidence: "published",
          title: "Dupuis dit Gilbert: From Bourges, France to the Beauce",
          text: "The Beauce “Dupuis dit Gilbert” line traces back to an immigrant from the Bourges region of France who married Marie Brunet at Sainte-Foy, near Québec City, on 13 November 1741; when the family settled in Saint-Joseph-de-Beauce, it adopted the name Gilbert. NosOrigines traces Philemon Dupuis Gilbert (1863–1937) back through Vital, Olivier, Pierre, and Charles-Joseph to this founding couple.",
          personId: "philemon-gilbert",
          personLabel: "Philemon Dupuis Gilbert"
        },
        {
          era: "1842",
          confidence: "published",
          title: "The Webster–Ashburton Treaty & the Madawaska Border",
          text: "The 1842 Webster–Ashburton Treaty settled the long-disputed northeastern boundary and established the present border between Maine and New Brunswick, following the St. John River through the Madawaska region. The Ouellet, Boutot, Beaulieu, and Collin families lived on both sides of that river, at Lac Baker in New Brunswick and Sainte-Luce, Maine.",
          personId: "ferdinand-ouellet",
          personLabel: "Ferdinand Ouellet"
        }
      ],
      people: {
        "gilbert-siblings": {
          id: "gilbert-siblings",
          name: "Charlene, Shirley, Bruce & Mark",
          shortName: "Charlene · Shirley · Bruce · Mark",
          generationLabel: "Starting generation",
          relationLabel: "Gilbert / Ouellette branch",
          living: true,
          livingNote: "Charlene & Shirley (twins)",
          fatherId: "donald-gilbert",
          motherId: "bernadette-ouellette",
          bio: [
            "Children of Donald Claude Gilbert and Bernadette Ouellette—including twin sisters Charlene and Shirley alongside brothers Bruce and Mark.",
            "From here the tree reaches back into French Canadian roots in Beauce, Quebec, and the Madawaska / Lac Baker borderlands of New Brunswick and northern Maine. Living family members are listed by name only."
          ]
        },
        "donald-gilbert": {
          id: "donald-gilbert",
          name: "Donald Claude Gilbert",
          shortName: "Donald Claude Gilbert",
          generationLabel: "Parents",
          relationLabel: "Maternal grandfather",
          years: "1934 – 2020",
          datesLine: "22 November 1934 – 8 July 2020",
          shortPlace: "Waterbury & Wolcott, CT",
          birth: "22 November 1934 · Waterbury, Connecticut",
          death: "8 July 2020 · Connecticut",
          marriage: "5 September 1959 · Waterbury, Connecticut",
          confidence: "verified",
          military: true,
          militaryBadge: "Korean War · U.S. Army (1954–1956)",
          spouseId: "bernadette-ouellette",
          fatherId: "valere-gilbert",
          motherId: "augustine-gilbert",
          bio: [
            "Born in Waterbury, Connecticut, to French Canadian immigrants Valère and Augustine Gilbert, Donald Claude Gilbert served in the U.S. Army during the Korean War era from 1954 to 1956.",
            "On 5 September 1959 he married Bernadette Ouellette in Waterbury, raising their four children in Connecticut."
          ],
          sources: [
            "U.S. Army Service & Veteran Records (1954–1956)",
            "Connecticut Marriage Record (5 Sep 1959, Waterbury)",
            "1940 & 1950 U.S. Censuses (Waterbury, CT)",
            "Obituary & family records (2020)"
          ]
        },
        "bernadette-ouellette": {
          id: "bernadette-ouellette",
          name: "Bernadette Ouellette",
          shortName: "Bernadette Ouellette",
          generationLabel: "Parents",
          relationLabel: "Maternal grandmother",
          years: "1938 – 1996",
          datesLine: "23 November 1938 – 27 May 1996",
          shortPlace: "Lac Baker, NB → Wolcott, CT",
          birth: "23 November 1938 · Lac Baker, Madawaska County, New Brunswick",
          death: "27 May 1996 · Wolcott, Connecticut",
          marriage: "5 September 1959 · Waterbury, Connecticut",
          confidence: "verified",
          spouseId: "donald-gilbert",
          fatherId: "edmond-ouellette",
          motherId: "emilie-beaulieu",
          bio: [
            "Born in Lac Baker, New Brunswick, Bernadette Ouellette came from a remarkably large French Canadian family whose reunions near the Vermont–Canadian border drew relatives in the thousands.",
            "Remembered by her family as a devout Catholic and a saintly woman, she married Donald Gilbert in Waterbury in 1959 and made her home in Wolcott, Connecticut."
          ],
          sources: [
            "Connecticut Marriage Record (5 Sep 1959, Waterbury)",
            "Connecticut Death Index (27 May 1996, Wolcott)",
            "Family records & oral history"
          ]
        },
        "valere-gilbert": {
          id: "valere-gilbert",
          name: "Valère Gilbert",
          shortName: "Valère Gilbert",
          generationLabel: "Grandparents",
          relationLabel: "Great-grandfather",
          years: "1892 – 1984",
          datesLine: "24 February 1892 – 11 October 1984",
          shortPlace: "St-Joseph-de-Beauce, QC → Waterbury, CT",
          birth: "24 February 1892 · Saint-Joseph-de-Beauce, Quebec",
          death: "11 October 1984 · Waterbury, Connecticut",
          marriage: "1922 · Saint-Joseph-de-Beauce, Quebec",
          confidence: "verified",
          spouseId: "augustine-gilbert",
          fatherId: "philemon-gilbert",
          motherId: "elisa-vachon",
          bio: [
            "Son of Philemon Dupuis Gilbert and Elisa Vachon, Valère was born in Saint-Joseph-de-Beauce, Quebec, and married Augustine Alexina Gilbert there in 1922.",
            "The family crossed into the United States via Newport, Vermont, in December 1925 and settled in Waterbury, Connecticut, where they appear in the 1930, 1940, and 1950 U.S. Censuses."
          ],
          sources: [
            "1922 Marriage Record (Saint-Joseph-de-Beauce, QC)",
            "1930, 1940 & 1950 U.S. Censuses (Waterbury, CT)",
            "Connecticut Death Index (11 Oct 1984, Waterbury)"
          ]
        },
        "augustine-gilbert": {
          id: "augustine-gilbert",
          name: "Augustine Alexina Gilbert",
          shortName: "Augustine Gilbert",
          generationLabel: "Grandparents",
          relationLabel: "Great-grandmother",
          years: "1903 – 1999",
          datesLine: "17 February 1903 – 11 November 1999",
          shortPlace: "Lévis/Lauzon, QC → Wolcott, CT",
          birth: "17 February 1903 · Lévis / Lauzon, Quebec",
          death: "11 November 1999 · Wolcott, Connecticut",
          marriage: "1922 · Saint-Joseph-de-Beauce, Quebec",
          confidence: "verified",
          spouseId: "valere-gilbert",
          bio: [
            "Born with the maiden name Gilbert in Lévis/Lauzon, Quebec, Augustine married Valère Gilbert in Saint-Joseph-de-Beauce in 1922.",
            "Her naturalization records document her arrival at Newport, Vermont, on 16 December 1925. She lived to age 96, passing away in Wolcott, Connecticut, in 1999."
          ],
          sources: [
            "U.S. Naturalization Records (arrival 16 Dec 1925, Newport, VT)",
            "1930, 1940 & 1950 U.S. Censuses (Waterbury, CT)",
            "Connecticut Death Index (11 Nov 1999, Wolcott)"
          ]
        },
        "philemon-gilbert": {
          id: "philemon-gilbert",
          name: "Philemon Dupuis Gilbert",
          shortName: "Philemon Dupuis Gilbert",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandfather",
          years: "1863 – 1937",
          datesLine: "1863 – 1937",
          shortPlace: "Beauce, Quebec",
          birth: "1863 · Quebec",
          death: "1937 · Quebec",
          confidence: "verified",
          spouseId: "elisa-vachon",
          bio: [
            "Father of Valère Gilbert. The 'Dupuis dit Gilbert' surname is a classic Beauce, Quebec dit-name lineage dating back to early French Canada."
          ],
          sources: [
            "Quebec parish & civil records",
            "Son Valère's 1922 marriage record"
          ]
        },
        "elisa-vachon": {
          id: "elisa-vachon",
          name: "Elisa Vachon",
          shortName: "Elisa Vachon",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandmother",
          years: "1869 – 1951",
          datesLine: "1869 – 1951",
          shortPlace: "Beauce, Quebec",
          birth: "1869 · Quebec",
          death: "1951 · Quebec",
          confidence: "verified",
          spouseId: "philemon-gilbert",
          bio: [
            "Wife of Philemon Dupuis Gilbert and mother of Valère Gilbert in Saint-Joseph-de-Beauce, Quebec."
          ],
          sources: [
            "Quebec parish & civil records",
            "Son Valère's 1922 marriage record"
          ]
        },
        "edmond-ouellette": {
          id: "edmond-ouellette",
          name: "Joseph Edmond Ouellette",
          shortName: "Edmond Ouellette",
          generationLabel: "Grandparents",
          relationLabel: "Great-grandfather",
          years: "1901 – 1978",
          datesLine: "6 April 1901 – 28 November 1978",
          shortPlace: "Lac Baker, New Brunswick",
          birth: "6 April 1901 · Lac Baker, Madawaska County, New Brunswick",
          death: "28 November 1978",
          marriage: "7 June 1922 · Lac Baker, New Brunswick",
          occupation: "Blacksmith",
          confidence: "verified",
          spouseId: "emilie-beaulieu",
          fatherId: "ferdinand-ouellet",
          motherId: "celine-boutot",
          bio: [
            "A 21-year-old blacksmith when he married Marie Émilie Beaulieu on 7 June 1922 in Lac Baker, New Brunswick, Edmond had both fathers serve as witnesses at the wedding, each signing the register with an X.",
            "Border-crossing records also document his travels into Maine in 1940 and 1943."
          ],
          sources: [
            "Provincial Archives of New Brunswick Marriage Record (7 Jun 1922, Lac Baker)",
            "U.S. Border Crossings from Canada (1940 & 1943, Maine)"
          ]
        },
        "emilie-beaulieu": {
          id: "emilie-beaulieu",
          name: "Marie Émilie Beaulieu",
          shortName: "Émilie Beaulieu",
          generationLabel: "Grandparents",
          relationLabel: "Great-grandmother",
          years: "1902 – 1968",
          datesLine: "17 March 1902 – 12 May 1968",
          shortPlace: "Lac Baker, New Brunswick",
          birth: "17 March 1902 · Lac Baker, Madawaska County, New Brunswick",
          death: "12 May 1968",
          marriage: "7 June 1922 · Lac Baker, New Brunswick",
          confidence: "verified",
          spouseId: "edmond-ouellette",
          fatherId: "fx-beaulieu",
          motherId: "seguille-collin",
          bio: [
            "Born in Lac Baker, New Brunswick, Marie Émilie Beaulieu came from a family of 18 children—a story fondly remembered across generations.",
            "She married Joseph Edmond Ouellette in Lac Baker on 7 June 1922."
          ],
          highlight: {
            label: "Family of 18 children at Lac Baker",
            text: "Émilie was one of eighteen children in the Beaulieu household at Lac Baker, anchoring the vast French Canadian reunions remembered by the family."
          },
          sources: [
            "Provincial Archives of New Brunswick Marriage Record (7 Jun 1922, Lac Baker)",
            "U.S. Border Crossings from Canada (1940 & 1943)"
          ]
        },
        "ferdinand-ouellet": {
          id: "ferdinand-ouellet",
          name: "Ferdinand Ouellet",
          shortName: "Ferdinand Ouellet",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandfather",
          years: "1873 – 1937",
          datesLine: "20 December 1873 – 5 August 1937",
          shortPlace: "Ste-Luce, ME → Lac Baker, NB",
          birth: "20 December 1873 · Sainte-Luce, Aroostook County, Maine",
          death: "5 August 1937 · Lac Baker, New Brunswick",
          marriage: "12 June 1899 · Clair, Madawaska County, New Brunswick",
          confidence: "verified",
          spouseId: "celine-boutot",
          fatherId: "ferdinand-ouellet-sr",
          motherId: "amedee-labbe",
          bio: [
            "Born across the St. John River in Sainte-Luce, Maine, Ferdinand Ouellet married Céline Boutot in Clair, New Brunswick, on 12 June 1899 and settled in Lac Baker.",
            "Both his 1899 marriage record and his 1937 New Brunswick death certificate confirm his parents as Ferdinand Ouellet Sr. and Amédée Labbé."
          ],
          sources: [
            "PANB Marriage Record (12 Jun 1899, Clair, NB)",
            "PANB Death Record (5 Aug 1937, Lac Baker, NB)"
          ]
        },
        "celine-boutot": {
          id: "celine-boutot",
          name: "Céline Boutot",
          shortName: "Céline Boutot",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandmother",
          years: "1879 – 1967",
          datesLine: "6 August 1879 – 8 March 1967",
          shortPlace: "Lac Baker & Edmundston, NB",
          birth: "6 August 1879 · Lac Baker, New Brunswick",
          death: "8 March 1967 · Edmundston, New Brunswick",
          marriage: "12 June 1899 · Clair, New Brunswick",
          confidence: "verified",
          spouseId: "ferdinand-ouellet",
          fatherId: "pierre-boutot",
          motherId: "demerise-saucier",
          bio: [
            "Born at Lac Baker, New Brunswick, Céline Boutot married Ferdinand Ouellet in Clair in 1899 and lived to age 87, passing away in Edmundston in March 1967.",
            "Her 1967 New Brunswick death record confirms her parents as Pierre Boutot and Démerise Saucier."
          ],
          sources: [
            "PANB Marriage Record (12 Jun 1899, Clair, NB)",
            "PANB Death Record (8 Mar 1967, Edmundston, NB)"
          ]
        },
        "ferdinand-ouellet-sr": {
          id: "ferdinand-ouellet-sr",
          name: "Ferdinand Ouellet Sr.",
          shortName: "Ferdinand Ouellet Sr.",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandfather",
          years: "Madawaska / Maine",
          shortPlace: "Ste-Luce, ME / Clair, NB",
          confidence: "verified",
          spouseId: "amedee-labbe",
          bio: [
            "Confirmed as the father of Ferdinand Ouellet (1873–1937) on both his son's 1899 Clair marriage record and 1937 Lac Baker death certificate."
          ],
          sources: [
            "PANB Marriage Record (1899) & Death Record (1937) of son Ferdinand"
          ]
        },
        "amedee-labbe": {
          id: "amedee-labbe",
          name: "Amédée Labbé",
          shortName: "Amédée Labbé",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandmother",
          years: "Madawaska / Maine",
          shortPlace: "Ste-Luce, ME / Clair, NB",
          confidence: "verified",
          spouseId: "ferdinand-ouellet-sr",
          bio: [
            "Confirmed as the mother of Ferdinand Ouellet (1873–1937) on both his 1899 Clair marriage record and his 1937 New Brunswick death certificate."
          ],
          sources: [
            "PANB Marriage Record (1899) & Death Record (1937) of son Ferdinand"
          ]
        },
        "pierre-boutot": {
          id: "pierre-boutot",
          name: "Pierre (Pitre) Boutot",
          shortName: "Pierre Boutot",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandfather",
          years: "Lac Baker, NB",
          shortPlace: "Madawaska Co., NB",
          confidence: "verified",
          spouseId: "demerise-saucier",
          bio: [
            "Confirmed as the father of Céline Boutot (1879–1967) on her 1899 Clair marriage record (as Pitre Boutot) and her 1967 Edmundston death record (as Pierre Boutot)."
          ],
          sources: [
            "PANB Marriage Record (1899) & Death Record (1967) of daughter Céline"
          ]
        },
        "demerise-saucier": {
          id: "demerise-saucier",
          name: "Démerise Saucier",
          shortName: "Démerise Saucier",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandmother",
          years: "Lac Baker, NB",
          shortPlace: "Madawaska Co., NB",
          confidence: "verified",
          spouseId: "pierre-boutot",
          bio: [
            "Confirmed as the mother of Céline Boutot (1879–1967) on her 1899 marriage record and 1967 New Brunswick death certificate."
          ],
          sources: [
            "PANB Marriage Record (1899) & Death Record (1967) of daughter Céline"
          ]
        },
        "fx-beaulieu": {
          id: "fx-beaulieu",
          name: "François-Xavier Beaulieu",
          shortName: "François-Xavier Beaulieu",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandfather",
          years: "1875 – 1963",
          datesLine: "November 1875 – 1963",
          shortPlace: "Lac Baker, New Brunswick",
          birth: "November 1875 · New Brunswick",
          death: "1963",
          marriage: "10 June 1901 · Lac Baker, New Brunswick",
          confidence: "verified",
          spouseId: "seguille-collin",
          fatherId: "salomon-beaulieu",
          motherId: "marie-pelletier",
          bio: [
            "Married Séguille Collin at Lac Baker on 10 June 1901; their marriage record confirms his parents as Salomon Beaulieu and Marie-Demerise Pelletier. He witnessed his daughter Émilie's wedding in 1922."
          ],
          sources: [
            "PANB Marriage Record (10 Jun 1901, Lac Baker, NB)",
            "Daughter Émilie's 1922 Marriage Record"
          ]
        },
        "seguille-collin": {
          id: "seguille-collin",
          name: "Séguille Collin",
          shortName: "Séguille Collin",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandmother",
          years: "1878 – 1922",
          datesLine: "1878 – November 1922",
          shortPlace: "Lac Baker, New Brunswick",
          birth: "1878 · New Brunswick",
          death: "November 1922",
          marriage: "10 June 1901 · Lac Baker, New Brunswick",
          confidence: "verified",
          spouseId: "fx-beaulieu",
          fatherId: "honore-collin",
          motherId: "phelonise-martin",
          bio: [
            "Daughter of Honoré Collin and Phélonise Martin, Séguille Collin married François-Xavier Beaulieu in Lac Baker on 10 June 1901."
          ],
          sources: [
            "PANB Marriage Record (10 Jun 1901, Lac Baker, NB)"
          ]
        },
        "salomon-beaulieu": {
          id: "salomon-beaulieu",
          name: "Salomon Beaulieu",
          shortName: "Salomon Beaulieu",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandfather",
          years: "Madawaska, NB",
          shortPlace: "New Brunswick",
          confidence: "verified",
          spouseId: "marie-pelletier",
          bio: [
            "Confirmed as the father of François-Xavier Beaulieu on his 10 June 1901 Lac Baker marriage record."
          ],
          sources: [
            "PANB Marriage Record (10 Jun 1901, Lac Baker, NB)"
          ]
        },
        "marie-pelletier": {
          id: "marie-pelletier",
          name: "Marie-Demerise Pelletier",
          shortName: "Marie Pelletier",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandmother",
          years: "Madawaska, NB",
          shortPlace: "New Brunswick",
          confidence: "verified",
          spouseId: "salomon-beaulieu",
          bio: [
            "Confirmed as the mother of François-Xavier Beaulieu on his 10 June 1901 Lac Baker marriage record."
          ],
          sources: [
            "PANB Marriage Record (10 Jun 1901, Lac Baker, NB)"
          ]
        },
        "honore-collin": {
          id: "honore-collin",
          name: "Honoré Collin",
          shortName: "Honoré Collin",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandfather",
          years: "Madawaska, NB",
          shortPlace: "New Brunswick",
          confidence: "verified",
          spouseId: "phelonise-martin",
          bio: [
            "Confirmed as the father of Séguille Collin on her 10 June 1901 Lac Baker marriage record."
          ],
          sources: [
            "PANB Marriage Record (10 Jun 1901, Lac Baker, NB)"
          ]
        },
        "phelonise-martin": {
          id: "phelonise-martin",
          name: "Phélonise Martin",
          shortName: "Phélonise Martin",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandmother",
          years: "Madawaska, NB",
          shortPlace: "New Brunswick",
          confidence: "verified",
          spouseId: "honore-collin",
          bio: [
            "Confirmed as the mother of Séguille Collin on her 10 June 1901 Lac Baker marriage record."
          ],
          sources: [
            "PANB Marriage Record (10 Jun 1901, Lac Baker, NB)"
          ]
        }
      }
    }
  }
};
