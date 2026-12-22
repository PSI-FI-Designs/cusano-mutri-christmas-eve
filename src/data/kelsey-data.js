export const kelseyConfig = {
  defaultBranch: "mother",
  branches: {
    mother: {
      tabLabel: "Mother's Side (Renkiewicz / Boucher)",
      treeTitle: "Renkiewicz & Boucher Ancestry · 5 Generations",
      rootId: "aimee",
      defaultSelectedId: "norman-renkiewicz",
      historyHighlights: [
        {
          era: "1952",
          confidence: "verified",
          title: "U.S. Marine Corps in the Korean War",
          text: "Norman George Renkiewicz served with Fox Company, 2nd Battalion, 1st Marines in Korea and was wounded in action on 5 January 1952.",
          personId: "norman-renkiewicz",
          personLabel: "Norman G. Renkiewicz"
        },
        {
          era: "1890s – 1900s",
          confidence: "verified",
          title: "Polish Immigration to Meriden, Connecticut",
          text: "Thomas and Katherine Renkiewicz were part of the late-19th-century Polish immigrant wave that settled in Meriden. Wojciech Duszlak and Katie Kania, and John (Jan) Michalski and Eva Smieszek—who married in Meriden on 5 November 1902—also made their homes there, among Meriden's close-knit Polish American parish community at Saint Stanislaus.",
          personId: "thomas-renkiewicz",
          personLabel: "Thomas Renkiewicz"
        },
        {
          era: "1870s – 1900s",
          confidence: "verified",
          title: "French Canadian Roots from Quebec to New England",
          text: "Jean-Baptiste Boucher and Arzelie Benoit married at Precious Blood Parish in Woonsocket, Rhode Island, in 1876, and their son Adolph was born in Worcester, Massachusetts, in 1889. Tancrede (“Frank D.”) Dontigney and Leda Grimard, born in Quebec in 1858, settled in Meriden, where both are buried at Saint Laurent Cemetery.",
          personId: "adolph-boucher",
          personLabel: "Adolph Boucher"
        },
        {
          era: "1891 – 1893",
          confidence: "published",
          title: "Saint Stanislaus, Meriden's Polish Parish",
          text: "Saint Stanislaus parish in Meriden was established in 1891, and in 1893 it built the first Polish Roman Catholic church in Connecticut, dedicated on 8 January 1893. It is the oldest Polish parish in the Archdiocese of Hartford, and the Renkiewicz, Duszlak, and Michalski families were part of this parish community, where several are buried in Saint Stanislaus Cemetery.",
          personId: "anna-duslak",
          personLabel: "Anna “Sally” Duszlak"
        },
        {
          era: "1870s",
          confidence: "published",
          title: "Woonsocket's French Canadian Mother Parish",
          text: "Precious Blood Parish, where Jean-Baptiste Boucher and Arzelie Benoit married in 1876, is the mother parish of Woonsocket's French Canadian population, which took a leading role in the city as it grew into a Blackstone River textile center. Its church complex, built from the 1870s, stands as a landmark of that French Canadian community.",
          personId: "jb-boucher",
          personLabel: "Jean-Baptiste Boucher"
        }
      ],
      people: {
        aimee: {
          id: "aimee",
          name: "Aimee Renkiewicz",
          shortName: "Aimee Renkiewicz",
          generationLabel: "Starting generation",
          relationLabel: "Mother's side",
          living: true,
          fatherId: "norman-renkiewicz",
          motherId: "carole-boucher",
          bio: [
            "Daughter of Norman George Renkiewicz and Carole Ann Boucher. From here the pedigree traces upward through the Polish American Renkiewicz, Duszlak, and Michalski families of Meriden, Connecticut, and the French Canadian Boucher and Dontigney roots reaching back to Massachusetts and Quebec.",
            "Living family members are listed by name only."
          ]
        },
        "norman-renkiewicz": {
          id: "norman-renkiewicz",
          name: "Norman George Renkiewicz",
          shortName: "Norman G. Renkiewicz",
          generationLabel: "Parents",
          relationLabel: "Maternal grandfather",
          years: "1932 – 1999",
          datesLine: "1932 – 1999",
          shortPlace: "Meriden, Connecticut",
          birth: "1932 · Connecticut",
          death: "1999",
          confidence: "verified",
          military: true,
          militaryBadge: "Korean War · U.S. Marine Corps",
          spouseId: "carole-boucher",
          fatherId: "adolph-renkiewicz",
          motherId: "anna-duslak",
          bio: [
            "Son of Adolph Thomas Renkiewicz and Anna 'Sally' Duszlak, Norman George Renkiewicz served with honor in the United States Marine Corps during the Korean War.",
            "Assigned to Fox Company, 2nd Battalion, 1st Marines, he was wounded in action on 5 January 1952."
          ],
          highlight: {
            label: "U.S. Marine Corps · Korean War",
            text: "Served with F Company, 2nd Battalion, 1st Marines in Korea; wounded in action on 5 January 1952."
          },
          sources: [
            "U.S. Marine Corps Korean War Casualty & Service Records",
            "Connecticut & family records"
          ]
        },
        "carole-boucher": {
          id: "carole-boucher",
          name: "Carole Ann Boucher",
          shortName: "Carole Ann Boucher",
          generationLabel: "Parents",
          relationLabel: "Maternal grandmother",
          living: true,
          spouseId: "norman-renkiewicz",
          fatherId: "harold-boucher",
          motherId: "josephine-michalska",
          bio: [
            "Daughter of Harold Boucher and Josephine Michalska. Living family members are listed by name only."
          ]
        },
        "adolph-renkiewicz": {
          id: "adolph-renkiewicz",
          name: "Adolph Thomas Renkiewicz",
          shortName: "Adolph Renkiewicz",
          generationLabel: "Grandparents",
          relationLabel: "Great-grandfather",
          years: "1906 – 1977",
          datesLine: "1906 – 25 March 1977",
          shortPlace: "Meriden & Middletown, CT",
          birth: "1906 · Connecticut",
          death: "25 March 1977 · Middletown, Connecticut",
          confidence: "verified",
          spouseId: "anna-duslak",
          fatherId: "thomas-renkiewicz",
          motherId: "katherine-renkiewicz",
          bio: [
            "Son of Thomas and Katherine Renkiewicz, Adolph Thomas Renkiewicz married Anna 'Sally' Duszlak and raised his family in central Connecticut."
          ],
          sources: [
            "Connecticut Death Index (25 Mar 1977, Middletown)",
            "U.S. Census & Saint Stanislaus Cemetery records"
          ]
        },
        "anna-duslak": {
          id: "anna-duslak",
          name: "Anna “Sally” Duszlak",
          shortName: "Anna “Sally” Duszlak",
          generationLabel: "Grandparents",
          relationLabel: "Great-grandmother",
          years: "1906 – 1989",
          datesLine: "1906 – 1989",
          shortPlace: "Meriden, Connecticut",
          birth: "1906",
          death: "1989",
          burial: "Saint Stanislaus Cemetery, Meriden, Connecticut",
          confidence: "verified",
          spouseId: "adolph-renkiewicz",
          fatherId: "wojciech-duslak",
          motherId: "katie-kania",
          bio: [
            "Daughter of Polish immigrants Wojciech Duszlak and Katie Kania, Anna (known to family as Sally) was part of Meriden's close-knit Polish American parish community at Saint Stanislaus."
          ],
          sources: [
            "Saint Stanislaus Cemetery records (Meriden, CT)",
            "U.S. Census & family records"
          ]
        },
        "harold-boucher": {
          id: "harold-boucher",
          name: "Harold J. Boucher",
          shortName: "Harold J. Boucher",
          generationLabel: "Grandparents",
          relationLabel: "Great-grandfather",
          years: "1912 – 1981",
          datesLine: "1912 – 1981",
          shortPlace: "Meriden, Connecticut",
          birth: "1912 · Connecticut",
          death: "1981 · Connecticut",
          burial: "Saint Stanislaus Cemetery, Meriden, Connecticut",
          marriage: "21 June 1933 · Meriden, Connecticut",
          confidence: "verified",
          spouseId: "josephine-michalska",
          fatherId: "adolph-boucher",
          motherId: "mabel-dontigney",
          bio: [
            "Son of Adolph Boucher and Mabel Dontigney, Harold J. Boucher married Josephine Michalska in Meriden on 21 June 1933, uniting French Canadian and Polish American roots in central Connecticut."
          ],
          sources: [
            "Connecticut Marriage Index (21 Jun 1933, Meriden)",
            "Find a Grave (Saint Stanislaus Cemetery, Meriden)"
          ]
        },
        "josephine-michalska": {
          id: "josephine-michalska",
          name: "Josephine Michalska",
          shortName: "Josephine Michalska",
          generationLabel: "Grandparents",
          relationLabel: "Great-grandmother",
          years: "1914 – 1998",
          datesLine: "1914 – 1998",
          shortPlace: "Meriden, Connecticut",
          birth: "1914 · Connecticut",
          death: "1998",
          marriage: "21 June 1933 · Meriden, Connecticut",
          confidence: "verified",
          spouseId: "harold-boucher",
          fatherId: "john-michalski",
          motherId: "eva-smieszek",
          bio: [
            "Daughter of Polish immigrants John Michalski and Eva Smieszek, Josephine (recorded as Michalsky on her marriage index entry) married Harold J. Boucher in Meriden on 21 June 1933."
          ],
          sources: [
            "Connecticut Marriage Index (21 Jun 1933, Meriden)",
            "Parents' 1902 Meriden marriage & U.S. Census records"
          ]
        },
        "thomas-renkiewicz": {
          id: "thomas-renkiewicz",
          name: "Thomas Renkiewicz",
          shortName: "Thomas Renkiewicz",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandfather",
          years: "1865 – 1912",
          datesLine: "1865 – 1912",
          shortPlace: "Poland → Meriden, CT",
          birth: "1865",
          death: "1912",
          confidence: "published",
          spouseId: "katherine-renkiewicz",
          bio: [
            "Father of Adolph Thomas Renkiewicz. Part of the late-19th-century Polish immigrant wave that settled in Meriden, Connecticut."
          ],
          sources: [
            "Cemetery & Connecticut family records"
          ]
        },
        "katherine-renkiewicz": {
          id: "katherine-renkiewicz",
          name: "Katherine Renkiewicz",
          shortName: "Katherine Renkiewicz",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandmother",
          years: "d. 1949",
          datesLine: "Died 1949",
          shortPlace: "Meriden, Connecticut",
          death: "1949",
          confidence: "published",
          spouseId: "thomas-renkiewicz",
          bio: [
            "Wife of Thomas Renkiewicz and mother of Adolph Thomas Renkiewicz."
          ],
          sources: [
            "Cemetery & Connecticut family records"
          ]
        },
        "wojciech-duslak": {
          id: "wojciech-duslak",
          name: "Wojciech Duszlak",
          shortName: "Wojciech Duszlak",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandfather",
          years: "Poland → Meriden, CT",
          shortPlace: "Meriden, Connecticut",
          confidence: "published",
          spouseId: "katie-kania",
          bio: [
            "Father of Anna 'Sally' Duszlak. Polish immigrant who settled in Meriden, Connecticut, with his wife Katie Kania."
          ],
          sources: [
            "Saint Stanislaus Cemetery & U.S. Census records"
          ]
        },
        "katie-kania": {
          id: "katie-kania",
          name: "Katie Kania",
          shortName: "Katie Kania",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandmother",
          years: "Poland → Meriden, CT",
          shortPlace: "Meriden, Connecticut",
          confidence: "published",
          spouseId: "wojciech-duslak",
          bio: [
            "Wife of Wojciech Duszlak and mother of Anna 'Sally' Duszlak in Meriden, Connecticut."
          ],
          sources: [
            "Saint Stanislaus Cemetery & U.S. Census records"
          ]
        },
        "adolph-boucher": {
          id: "adolph-boucher",
          name: "Adolph Boucher",
          shortName: "Adolph Boucher",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandfather",
          years: "1889 – 1971",
          datesLine: "July 1889 – December 1971",
          shortPlace: "Worcester, MA → Meriden & Bridgeport, CT",
          birth: "July 1889 · Worcester, Massachusetts",
          death: "December 1971 · Bridgeport, Connecticut",
          burial: "Saint John Cemetery, Wallingford, Connecticut",
          marriage: "30 May 1909 · Meriden, Connecticut",
          confidence: "verified",
          spouseId: "mabel-dontigney",
          fatherId: "jb-boucher",
          motherId: "arzelie-benoit",
          bio: [
            "Born in Worcester, Massachusetts, Adolph Boucher married Mabel Dontigney in Meriden, Connecticut, on 30 May 1909. He died in Bridgeport in December 1971 and is buried beside Mabel at Saint John Cemetery in Wallingford."
          ],
          sources: [
            "Connecticut Marriage Index (30 May 1909, Meriden)",
            "Social Security Death Index (Dec 1971)",
            "Find a Grave (Saint John Cemetery, Wallingford)"
          ]
        },
        "mabel-dontigney": {
          id: "mabel-dontigney",
          name: "Mabel Dontigney",
          shortName: "Mabel Dontigney",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandmother",
          years: "c. 1888 – 1953",
          datesLine: "April 1888 – 1953",
          shortPlace: "Meriden, Connecticut",
          birth: "c. April 1888 · Meriden, Connecticut",
          death: "1953 · Connecticut",
          burial: "Saint John Cemetery, Wallingford, Connecticut",
          marriage: "30 May 1909 · Meriden, Connecticut",
          confidence: "verified",
          spouseId: "adolph-boucher",
          fatherId: "tancrede-dontigney",
          motherId: "leda-grimard",
          bio: [
            "Born in Meriden to French Canadian parents Tancrede ('Frank D.') Dontigney and Leda Grimard, Mabel married Adolph Boucher on 30 May 1909 in Meriden."
          ],
          sources: [
            "Connecticut Marriage Index (30 May 1909, Meriden)",
            "1900 U.S. Census (Meriden, CT)",
            "Find a Grave (Saint John Cemetery, Wallingford)"
          ]
        },
        "jb-boucher": {
          id: "jb-boucher",
          name: "Jean-Baptiste Boucher",
          shortName: "Jean-Baptiste Boucher",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandfather",
          years: "Quebec → RI / MA",
          shortPlace: "Ste-Élisabeth, QC → Woonsocket, RI",
          confidence: "published",
          spouseId: "arzelie-benoit",
          bio: [
            "French Canadian line connected to Woonsocket, Rhode Island, and Ste-Élisabeth, Joliette, Quebec, where Jean-Baptiste Boucher married Arzelie Benoit at Precious Blood Parish in 1876."
          ],
          sources: [
            "Quintin, Les mariages de Précieux Sang, Woonsocket, RI",
            "Quebec parish transcriptions (NosOrigines)"
          ]
        },
        "arzelie-benoit": {
          id: "arzelie-benoit",
          name: "Arzelie Benoit",
          shortName: "Arzelie Benoit",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandmother",
          years: "Quebec → RI / MA",
          shortPlace: "Woonsocket, RI",
          confidence: "published",
          spouseId: "jb-boucher",
          bio: [
            "Married Jean-Baptiste Boucher on 24 April 1876 at Precious Blood Parish in Woonsocket, Rhode Island."
          ],
          sources: [
            "Quintin, Les mariages de Précieux Sang, Woonsocket, RI"
          ]
        },
        "tancrede-dontigney": {
          id: "tancrede-dontigney",
          name: "Tancrede “Frank D.” Dontigney",
          shortName: "Tancrede Dontigney",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandfather",
          years: "1858 – 1911",
          datesLine: "1858 – 1911",
          shortPlace: "Quebec → Meriden, CT",
          birth: "1858 · Quebec",
          death: "1911 · Meriden, Connecticut",
          burial: "Saint Laurent Cemetery, Meriden, Connecticut",
          confidence: "published",
          spouseId: "leda-grimard",
          bio: [
            "Recorded as 'Frank D. Dontigney' in the 1900 U.S. Census and Tancrede Dontigney on his Saint Laurent Cemetery stone in Meriden. Dontigney is the Connecticut spelling of the Quebec surname Dontigny."
          ],
          sources: [
            "1900 U.S. Census (Meriden, CT)",
            "Find a Grave (Saint Laurent Cemetery, Meriden)"
          ]
        },
        "leda-grimard": {
          id: "leda-grimard",
          name: "Leda Grimard",
          shortName: "Leda Grimard",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandmother",
          years: "1858 – 1935",
          datesLine: "1858 – 1935",
          shortPlace: "Quebec → Meriden, CT",
          birth: "1858 · Quebec",
          death: "1935 · Meriden, Connecticut",
          burial: "Saint Laurent Cemetery, Meriden, Connecticut",
          confidence: "published",
          spouseId: "tancrede-dontigney",
          bio: [
            "Marie Leda Grimard married Tancrede Dontigney and settled in Meriden, Connecticut, where both are buried at Saint Laurent Cemetery."
          ],
          sources: [
            "1900 U.S. Census (Meriden, CT)",
            "Find a Grave (Saint Laurent Cemetery, Meriden)"
          ]
        },
        "john-michalski": {
          id: "john-michalski",
          name: "John (Jan) Michalski",
          shortName: "John Michalski",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandfather",
          years: "b. 1878",
          datesLine: "Born 1878",
          shortPlace: "Poland → Meriden, CT",
          birth: "1878 · Poland",
          marriage: "5 November 1902 · Meriden, Connecticut",
          confidence: "verified",
          spouseId: "eva-smieszek",
          bio: [
            "Born in Poland, John (recorded as Jan on his marriage record) married Eva Smieszek in Meriden, Connecticut, on 5 November 1902."
          ],
          sources: [
            "Connecticut Marriage Index (5 Nov 1902, Meriden)",
            "U.S. Census & naturalization records"
          ]
        },
        "eva-smieszek": {
          id: "eva-smieszek",
          name: "Eva Smieszek",
          shortName: "Eva Smieszek",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandmother",
          years: "c. 1879 – 1951",
          datesLine: "1879/1880 – 1951",
          shortPlace: "Poland → Meriden, CT",
          birth: "1879/1880 · Poland",
          death: "1951 · Connecticut",
          marriage: "5 November 1902 · Meriden, Connecticut",
          confidence: "verified",
          spouseId: "john-michalski",
          bio: [
            "Married John (Jan) Michalski in Meriden, Connecticut, on 5 November 1902; mother of Josephine Michalska."
          ],
          sources: [
            "Connecticut Marriage Index (5 Nov 1902, Meriden)",
            "U.S. Census & family records"
          ]
        }
      }
    },

    father: {
      tabLabel: "Father's Side (Gallagher / Bowe)",
      treeTitle: "Gallagher & Bowe Ancestry · 6 Generations",
      rootId: "mark-gallagher",
      defaultSelectedId: "philip-gallagher",
      historyHighlights: [
        {
          era: "1953 – 1957",
          confidence: "verified",
          title: "Early Cold War Air Force & Naval Reserve Service",
          text: "Born in Limestone, Maine, Philip Leroy Gallagher served in the U.S. Naval Reserve in 1953 and then in the U.S. Air Force from 1953 to 1957. He married Joan Norma Bowe and made his home in Meriden, Connecticut.",
          personId: "philip-gallagher",
          personLabel: "Philip L. Gallagher"
        },
        {
          era: "1800s – 1900s",
          confidence: "verified",
          title: "The Aroostook County & New Brunswick Borderland",
          text: "The Gallagher, DeMerchant, Richardson, Fitzsimmons, and Adams lines lived around Limestone and Caribou, Maine, with DeMerchant and Richardson roots across the border in Carleton County, New Brunswick. Later generations, including Lenwood Chester Gallagher and Veleda Mary Fitzsimmons, moved south to central Connecticut.",
          personId: "chester-gallagher",
          personLabel: "Chester Roy Gallagher"
        },
        {
          era: "1800s – 1900s",
          confidence: "verified",
          title: "Pennsylvania Anthracite Country & Nova Scotia Roots",
          text: "William L. Eroh Sr. and Elizabeth Thirloway, daughter of William Thirloway and Margaret Bowers, raised their family in Mount Carmel, Pennsylvania's anthracite coal region; William is buried at Odd Fellows Cemetery in Centralia. On the Bowe side, Almeda F. Patterson was born in Nova Scotia and married Joseph Francis Bowe in Southington, Connecticut, in 1914.",
          personId: "william-eroh",
          personLabel: "William L. Eroh Sr."
        },
        {
          era: "1838 – 1839",
          confidence: "published",
          title: "The Bloodless Aroostook War",
          text: "In 1838–39 the disputed boundary between Maine and New Brunswick flared into the Aroostook War, a bloodless standoff in which officials from both sides arrested “trespassers” and Maine called for 10,000 militia volunteers. The dispute was settled by the 1842 Webster–Ashburton Treaty, which fixed the border through the Aroostook and Madawaska country where the DeMerchant, Richardson, Gallagher, and Fitzsimmons families lived.",
          personId: "george-demerchant",
          personLabel: "George F. DeMerchant"
        },
        {
          era: "1790 – 1930",
          confidence: "published",
          title: "Mount Carmel in Pennsylvania's Coal Region",
          text: "Mount Carmel, in Northumberland County's Western Middle Anthracite Field, saw anthracite coal discovered nearby in 1790, and mining grew rapidly after the railroad arrived in 1854. The borough reached its peak population in the early 20th century, anchored by large operations such as the Alaska and Scott collieries; William L. Eroh Sr. and Elizabeth Thirloway lived there with their children in 1920.",
          personId: "william-eroh",
          personLabel: "William L. Eroh Sr."
        }
      ],
      people: {
        "mark-gallagher": {
          id: "mark-gallagher",
          name: "Mark Gallagher",
          shortName: "Mark Gallagher",
          generationLabel: "Starting generation",
          relationLabel: "Father's side",
          living: true,
          fatherId: "philip-gallagher",
          motherId: "joan-bowe",
          bio: [
            "Son of Philip Leroy Gallagher and Joan Norma Bowe. From here the pedigree traces the Maine-to-Connecticut migration of the Gallagher and Fitzsimmons families from Aroostook County and New Brunswick, alongside the Bowe, Patterson, Eroh, and Thirloway lines from Connecticut, Nova Scotia, and Pennsylvania.",
            "Living family members are listed by name only."
          ]
        },
        "philip-gallagher": {
          id: "philip-gallagher",
          name: "Philip Leroy Gallagher",
          shortName: "Philip L. Gallagher",
          generationLabel: "Parents",
          relationLabel: "Paternal grandfather",
          years: "1935 – 1992",
          datesLine: "1935 – 1992",
          shortPlace: "Limestone, ME → Meriden, CT",
          birth: "1935 · Limestone, Aroostook County, Maine",
          death: "1992 · Meriden, Connecticut",
          confidence: "verified",
          military: true,
          militaryBadge: "U.S. Air Force (1953–1957)",
          spouseId: "joan-bowe",
          fatherId: "lenwood-gallagher",
          motherId: "veleda-fitzsimmons",
          bio: [
            "Born in Limestone, Maine, Philip Leroy Gallagher served in the U.S. Naval Reserve in 1953 and then in the U.S. Air Force from 1953 to 1957.",
            "He married Joan Norma Bowe and made his home in Meriden, Connecticut."
          ],
          highlight: {
            label: "Military service · Maine to Connecticut",
            text: "U.S. Naval Reserve (1953) and U.S. Air Force (1953–1957). Both his Gallagher and Fitzsimmons families migrated south from Limestone and Caribou, Maine, to central Connecticut."
          },
          sources: [
            "U.S. Air Force & Veteran records",
            "Connecticut & family records"
          ]
        },
        "joan-bowe": {
          id: "joan-bowe",
          name: "Joan Norma Bowe",
          shortName: "Joan Norma Bowe",
          generationLabel: "Parents",
          relationLabel: "Paternal grandmother",
          years: "1939 – 2013",
          datesLine: "1939 – 2013",
          shortPlace: "Meriden & Wallingford, CT",
          birth: "1939 · Meriden, Connecticut",
          death: "2013 · Wallingford, Connecticut",
          confidence: "verified",
          spouseId: "philip-gallagher",
          fatherId: "hillard-bowe",
          motherId: "dorothy-eroh",
          bio: [
            "Born in Meriden, Connecticut, to Hillard 'Buck' Bowe and Dorothy 'Dot' Eroh, Joan Norma Bowe married Philip Leroy Gallagher and lived in the Meriden and Wallingford area."
          ],
          sources: [
            "Connecticut vital & obituary records"
          ]
        },
        "lenwood-gallagher": {
          id: "lenwood-gallagher",
          name: "Lenwood Chester Gallagher",
          shortName: "Lenwood Gallagher",
          generationLabel: "Grandparents",
          relationLabel: "Great-grandfather",
          years: "1912 – 1998",
          datesLine: "21 July 1912 – 6 August 1998",
          shortPlace: "Limestone, ME → Meriden, CT",
          birth: "21 July 1912 · Limestone, Aroostook County, Maine",
          death: "6 August 1998 · Branford, Connecticut",
          burial: "Walnut Grove Cemetery, Meriden, Connecticut",
          confidence: "verified",
          spouseId: "veleda-fitzsimmons",
          fatherId: "chester-gallagher",
          motherId: "laura-richardson",
          bio: [
            "Born in Limestone, Maine, Lenwood (sometimes spelled Linwood) Chester Gallagher married Veleda Mary Fitzsimmons and moved south to Meriden, Connecticut.",
            "He is buried at Walnut Grove Cemetery in Meriden."
          ],
          sources: [
            "Connecticut Death Index (6 Aug 1998, Branford)",
            "Find a Grave (Walnut Grove Cemetery, Meriden)",
            "Family obituaries"
          ]
        },
        "veleda-fitzsimmons": {
          id: "veleda-fitzsimmons",
          name: "Veleda Mary Fitzsimmons",
          shortName: "Veleda Fitzsimmons",
          generationLabel: "Grandparents",
          relationLabel: "Great-grandmother",
          years: "1915 – 2007",
          datesLine: "1915 – 2007",
          shortPlace: "Aroostook Co., ME → Meriden, CT",
          birth: "1915 · Maine",
          death: "2007",
          burial: "Walnut Grove Cemetery, Meriden, Connecticut",
          confidence: "verified",
          spouseId: "lenwood-gallagher",
          fatherId: "roy-fitzsimmons",
          motherId: "adelaide-adams",
          bio: [
            "Daughter of Roy C. Fitzsimmons and Adelaide Adams (confirmed by her sister Velma's 1998 Hartford Courant obituary), Veleda married Lenwood Chester Gallagher and is buried at Walnut Grove Cemetery in Meriden."
          ],
          sources: [
            "Hartford Courant obituary of sister Velma Cochran (17 Sep 1998)",
            "Find a Grave (Walnut Grove Cemetery, Meriden)"
          ]
        },
        "hillard-bowe": {
          id: "hillard-bowe",
          name: "Hillard “Buck” Bowe",
          shortName: "Hillard “Buck” Bowe",
          generationLabel: "Grandparents",
          relationLabel: "Great-grandfather",
          years: "1915 – 1981",
          datesLine: "1915 – 12 June 1981",
          shortPlace: "Meriden, Connecticut",
          birth: "1915 · Connecticut",
          death: "12 June 1981 · Meriden, Connecticut",
          confidence: "verified",
          spouseId: "dorothy-eroh",
          fatherId: "joseph-bowe",
          motherId: "almeda-patterson",
          bio: [
            "Son of Joseph Francis Bowe and Almeda F. Patterson, Hillard 'Buck' Bowe married Dorothy 'Dot' Eroh and lived in Meriden, Connecticut."
          ],
          sources: [
            "Connecticut Death Index (12 Jun 1981, Meriden)"
          ]
        },
        "dorothy-eroh": {
          id: "dorothy-eroh",
          name: "Dorothy “Dot” Eroh",
          shortName: "Dorothy “Dot” Eroh",
          generationLabel: "Grandparents",
          relationLabel: "Great-grandmother",
          years: "1920 – 1987",
          datesLine: "1920 – 22 June 1987",
          shortPlace: "Mount Carmel, PA → Meriden, CT",
          birth: "1920 · Pennsylvania",
          death: "22 June 1987 · Meriden, Connecticut",
          confidence: "verified",
          spouseId: "hillard-bowe",
          fatherId: "william-eroh",
          motherId: "elizabeth-thirloway",
          bio: [
            "Daughter of William L. Eroh Sr. and Elizabeth Thirloway of Pennsylvania's anthracite coal region, Dorothy 'Dot' Eroh married Hillard 'Buck' Bowe and lived in Meriden, Connecticut."
          ],
          sources: [
            "Connecticut Death Index (22 Jun 1987, Meriden)",
            "Pennsylvania census & cemetery records"
          ]
        },
        "chester-gallagher": {
          id: "chester-gallagher",
          name: "Chester Roy Gallagher",
          shortName: "Chester Roy Gallagher",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandfather",
          years: "1887 – 1973",
          datesLine: "21 July 1887 – 27 October 1973",
          shortPlace: "Limestone, ME",
          birth: "21 July 1887 · Limestone, Aroostook County, Maine",
          death: "27 October 1973 · Orlando, Florida",
          burial: "Webster Cemetery, Limestone, Maine",
          confidence: "published",
          spouseId: "laura-richardson",
          fatherId: "james-gallagher",
          motherId: "louisa-demerchant",
          bio: [
            "Son of James W. Gallagher and Louisa Sarah DeMerchant, Chester Roy Gallagher was born in Limestone, Maine, married Laura Constance Richardson, and is buried at Webster Cemetery in Limestone."
          ],
          sources: [
            "Find a Grave #113722968 (Webster Cemetery, Limestone, ME)"
          ]
        },
        "laura-richardson": {
          id: "laura-richardson",
          name: "Laura Constance Richardson",
          shortName: "Laura Richardson",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandmother",
          years: "1888 – 1953",
          datesLine: "10 April 1888 – 16 March 1953",
          shortPlace: "Carleton Co., NB → Limestone, ME",
          birth: "10 April 1888 · Lower Brighton, Carleton County, New Brunswick",
          death: "16 March 1953 · Middletown, Connecticut",
          burial: "Webster Cemetery, Limestone, Maine",
          confidence: "published",
          spouseId: "chester-gallagher",
          fatherId: "c-richardson",
          motherId: "martha-fisher",
          bio: [
            "Born in Lower Brighton, Carleton County, New Brunswick, Laura Constance Richardson married Chester Roy Gallagher in Limestone, Maine, and passed away in Middletown, Connecticut, in 1953."
          ],
          sources: [
            "Find a Grave #113723085 (Webster Cemetery, Limestone, ME)"
          ]
        },
        "james-gallagher": {
          id: "james-gallagher",
          name: "James W. Gallagher",
          shortName: "James W. Gallagher",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandfather",
          years: "1850 – 1892",
          datesLine: "9 June 1850 – 1892",
          shortPlace: "Caribou & Limestone, ME",
          birth: "9 June 1850 · Caribou, Aroostook County, Maine",
          death: "1892",
          confidence: "published",
          spouseId: "louisa-demerchant",
          bio: [
            "Born in Caribou, Maine, James William Gallagher married Louisa Sarah DeMerchant around 1872 in Limestone, Maine."
          ],
          sources: [
            "Find a Grave #121817738 (spouse Louisa's memorial)"
          ]
        },
        "louisa-demerchant": {
          id: "louisa-demerchant",
          name: "Louisa Sarah DeMerchant",
          shortName: "Louisa DeMerchant",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandmother",
          years: "1854 – 1929",
          datesLine: "1 April 1854 – 3 April 1929",
          shortPlace: "Carleton Co., NB → Limestone, ME",
          birth: "1 April 1854 · Upper Wicklow, Carleton County, New Brunswick",
          death: "3 April 1929 · Limestone, Aroostook County, Maine",
          burial: "Webster Cemetery, Limestone, Maine",
          confidence: "published",
          spouseId: "james-gallagher",
          fatherId: "george-demerchant",
          motherId: "zilpha-anderson",
          bio: [
            "Born in Upper Wicklow, Carleton County, New Brunswick, to George F. DeMerchant and Zilpha Anderson, Louisa married James W. Gallagher and settled across the border in Limestone, Maine."
          ],
          sources: [
            "Find a Grave #121817738 (Webster Cemetery, Limestone, ME)"
          ]
        },
        "george-demerchant": {
          id: "george-demerchant",
          name: "George F. DeMerchant",
          shortName: "George F. DeMerchant",
          generationLabel: "3× Great-grandparents",
          relationLabel: "4× Great-grandfather",
          years: "1819 – 1905",
          datesLine: "1819 – 19 October 1905",
          shortPlace: "Carleton Co., NB → Caribou, ME",
          birth: "1819",
          death: "19 October 1905 · Caribou, Aroostook County, Maine",
          burial: "Evergreen Cemetery, Caribou, Maine",
          confidence: "published",
          spouseId: "zilpha-anderson",
          bio: [
            "Father of Louisa Sarah DeMerchant and buried at Evergreen Cemetery in Caribou, Maine. Careful research confirmed he is a distinct individual from an older George DeMerchant (1807–1868) of Wicklow, so no earlier Loyalist descent is claimed without a primary record."
          ],
          sources: [
            "Find a Grave (Evergreen Cemetery, Caribou, ME)",
            "Daughter Louisa's memorial #121817738"
          ]
        },
        "zilpha-anderson": {
          id: "zilpha-anderson",
          name: "Zilpha Anderson",
          shortName: "Zilpha Anderson",
          generationLabel: "3× Great-grandparents",
          relationLabel: "4× Great-grandmother",
          years: "1820 – 1892",
          datesLine: "1820 – 1892",
          shortPlace: "New Brunswick / Maine",
          birth: "1820",
          death: "1892",
          confidence: "published",
          spouseId: "george-demerchant",
          bio: [
            "Wife of George F. DeMerchant and mother of Louisa Sarah DeMerchant."
          ],
          sources: [
            "Daughter Louisa's memorial #121817738"
          ]
        },
        "c-richardson": {
          id: "c-richardson",
          name: "C. Richardson",
          shortName: "C. Richardson",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandfather",
          years: "New Brunswick",
          shortPlace: "Carleton Co., NB",
          confidence: "published",
          spouseId: "martha-fisher",
          bio: [
            "Father of Laura Constance Richardson of Lower Brighton, Carleton County, New Brunswick."
          ],
          sources: [
            "Ancestry & family records"
          ]
        },
        "martha-fisher": {
          id: "martha-fisher",
          name: "Martha Fisher",
          shortName: "Martha Fisher",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandmother",
          years: "New Brunswick",
          shortPlace: "Carleton Co., NB",
          confidence: "published",
          spouseId: "c-richardson",
          bio: [
            "Mother of Laura Constance Richardson of Lower Brighton, Carleton County, New Brunswick."
          ],
          sources: [
            "Ancestry & family records"
          ]
        },
        "roy-fitzsimmons": {
          id: "roy-fitzsimmons",
          name: "Roy C. Fitzsimmons",
          shortName: "Roy C. Fitzsimmons",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandfather",
          years: "1890 – 1967",
          datesLine: "22 March 1890 – 4 December 1967",
          shortPlace: "Aroostook Co., ME → Middletown, CT",
          birth: "22 March 1890 (or 1889) · Aroostook County, Maine",
          death: "4 December 1967 · Middletown, Connecticut",
          burial: "Pine Grove Cemetery, Middletown, Connecticut",
          confidence: "verified",
          spouseId: "adelaide-adams",
          fatherId: "james-fitzsimmons",
          motherId: "louise-cox",
          bio: [
            "Born in Aroostook County, Maine, Roy C. Fitzsimmons married Adelaide Adams in Limestone and later moved south to Middletown, Connecticut, where both are buried at Pine Grove Cemetery."
          ],
          sources: [
            "Find a Grave (Pine Grove Cemetery, Middletown, CT)",
            "Daughter Velma's 1998 Hartford Courant obituary"
          ]
        },
        "adelaide-adams": {
          id: "adelaide-adams",
          name: "Adelaide Adams",
          shortName: "Adelaide Adams",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandmother",
          years: "1891 – 1965",
          datesLine: "24 August 1891 – 14 November 1965",
          shortPlace: "Limestone, ME → Middletown, CT",
          birth: "24 August 1891 · Limestone, Aroostook County, Maine",
          death: "14 November 1965 · Middletown, Connecticut",
          burial: "Pine Grove Cemetery, Middletown, Connecticut",
          confidence: "verified",
          spouseId: "roy-fitzsimmons",
          fatherId: "charles-adams",
          motherId: "mary-ann-adams",
          bio: [
            "Born in Limestone, Maine, Adelaide Adams married Roy C. Fitzsimmons and moved to Middletown, Connecticut."
          ],
          sources: [
            "Find a Grave (Pine Grove Cemetery, Middletown, CT)",
            "Daughter Velma's 1998 Hartford Courant obituary"
          ]
        },
        "james-fitzsimmons": {
          id: "james-fitzsimmons",
          name: "James Fitzsimmons",
          shortName: "James Fitzsimmons",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandfather",
          years: "Aroostook Co., ME",
          shortPlace: "Caswell / Limestone, ME",
          confidence: "published",
          spouseId: "louise-cox",
          bio: [
            "Father of Roy C. Fitzsimmons in Aroostook County, Maine."
          ],
          sources: [
            "Family records & Ancestry"
          ]
        },
        "louise-cox": {
          id: "louise-cox",
          name: "Louise (Cox) Fitzsimmons",
          shortName: "Louise Cox",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandmother",
          years: "Aroostook Co., ME",
          shortPlace: "Caswell / Limestone, ME",
          confidence: "published",
          spouseId: "james-fitzsimmons",
          bio: [
            "Mother of Roy C. Fitzsimmons in Aroostook County, Maine."
          ],
          sources: [
            "Family records & Ancestry"
          ]
        },
        "charles-adams": {
          id: "charles-adams",
          name: "Charles Albert Adams",
          shortName: "Charles Albert Adams",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandfather",
          years: "Maine",
          shortPlace: "Aroostook Co., ME",
          confidence: "published",
          spouseId: "mary-ann-adams",
          bio: [
            "Father of Adelaide Adams."
          ],
          sources: [
            "Ancestry & family records"
          ]
        },
        "mary-ann-adams": {
          id: "mary-ann-adams",
          name: "Mary Ann Adams",
          shortName: "Mary Ann Adams",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandmother",
          years: "Maine",
          shortPlace: "Aroostook Co., ME",
          confidence: "published",
          spouseId: "charles-adams",
          bio: [
            "Mother of Adelaide Adams."
          ],
          sources: [
            "Ancestry & family records"
          ]
        },
        "joseph-bowe": {
          id: "joseph-bowe",
          name: "Joseph Francis Bowe",
          shortName: "Joseph Francis Bowe",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandfather",
          years: "1887 – 1939",
          datesLine: "25 July 1887 – May 1939",
          shortPlace: "Meriden, Connecticut",
          birth: "25 July 1887 · Meriden, Connecticut",
          death: "May 1939 · Connecticut",
          marriage: "24 April 1914 · Southington, Connecticut",
          confidence: "verified",
          spouseId: "almeda-patterson",
          bio: [
            "Born in Meriden, Connecticut, Joseph Francis Bowe married Almeda F. Patterson in Southington on 24 April 1914."
          ],
          sources: [
            "Connecticut Marriage Index (24 Apr 1914, Southington)",
            "U.S. Census & Find a Grave records"
          ]
        },
        "almeda-patterson": {
          id: "almeda-patterson",
          name: "Almeda F. Patterson",
          shortName: "Almeda Patterson",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandmother",
          years: "c. 1898 – 1957",
          datesLine: "c. 1898 – 1957",
          shortPlace: "Nova Scotia → Meriden, CT",
          birth: "c. 1898 · Nova Scotia, Canada",
          death: "1957 · Meriden, Connecticut",
          marriage: "24 April 1914 · Southington, Connecticut",
          confidence: "verified",
          spouseId: "joseph-bowe",
          fatherId: "byron-patterson",
          motherId: "beatrice-patterson",
          bio: [
            "Born in Nova Scotia, Almeda F. Patterson moved to Connecticut and married Joseph Francis Bowe in Southington on 24 April 1914."
          ],
          sources: [
            "Connecticut Marriage Index (24 Apr 1914, Southington)",
            "Connecticut Death Index (1957, Meriden)"
          ]
        },
        "byron-patterson": {
          id: "byron-patterson",
          name: "Byron Patterson",
          shortName: "Byron Patterson",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandfather",
          years: "Nova Scotia",
          shortPlace: "Nova Scotia, Canada",
          confidence: "published",
          spouseId: "beatrice-patterson",
          bio: [
            "Father of Almeda F. Patterson."
          ],
          sources: [
            "Ancestry & family records"
          ]
        },
        "beatrice-patterson": {
          id: "beatrice-patterson",
          name: "Beatrice Patterson",
          shortName: "Beatrice Patterson",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandmother",
          years: "Nova Scotia",
          shortPlace: "Nova Scotia, Canada",
          confidence: "published",
          spouseId: "byron-patterson",
          bio: [
            "Mother of Almeda F. Patterson."
          ],
          sources: [
            "Ancestry & family records"
          ]
        },
        "william-eroh": {
          id: "william-eroh",
          name: "William L. Eroh Sr.",
          shortName: "William L. Eroh Sr.",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandfather",
          years: "1892 – 1940",
          datesLine: "1892 – 1940",
          shortPlace: "Mount Carmel & Centralia, PA",
          birth: "1892 · Pennsylvania",
          death: "1940 · Pennsylvania",
          burial: "Odd Fellows Cemetery, Centralia, Pennsylvania",
          confidence: "verified",
          spouseId: "elizabeth-thirloway",
          fatherId: "joseph-eroh",
          motherId: "annie-eroh",
          bio: [
            "Lived with his wife Elizabeth Thirloway and their children in Mount Carmel, Pennsylvania, in the 1920 U.S. Census. Buried at Odd Fellows Cemetery in Centralia, Pennsylvania."
          ],
          sources: [
            "1920 U.S. Census (Mount Carmel, PA)",
            "Find a Grave (Odd Fellows Cemetery, Centralia, PA)"
          ]
        },
        "elizabeth-thirloway": {
          id: "elizabeth-thirloway",
          name: "Elizabeth Thirloway",
          shortName: "Elizabeth Thirloway",
          generationLabel: "Great-grandparents",
          relationLabel: "2× Great-grandmother",
          years: "1897 – 1950",
          datesLine: "1897 – 1950",
          shortPlace: "Mount Carmel & Centralia, PA",
          birth: "1897 · Pennsylvania",
          death: "1950 · Pennsylvania",
          burial: "Odd Fellows Cemetery, Centralia, Pennsylvania",
          confidence: "verified",
          spouseId: "william-eroh",
          fatherId: "william-thirloway",
          motherId: "margaret-bowers",
          bio: [
            "Daughter of William Thirloway and Margaret Bowers, Elizabeth married William L. Eroh Sr. and raised their family in Mount Carmel, Pennsylvania. Buried at Odd Fellows Cemetery in Centralia."
          ],
          sources: [
            "1920 U.S. Census (Mount Carmel, PA)",
            "Find a Grave (Odd Fellows Cemetery, Centralia, PA)"
          ]
        },
        "joseph-eroh": {
          id: "joseph-eroh",
          name: "Joseph Eroh",
          shortName: "Joseph Eroh",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandfather",
          years: "Pennsylvania",
          shortPlace: "Pennsylvania",
          confidence: "published",
          spouseId: "annie-eroh",
          bio: [
            "Father of William L. Eroh Sr."
          ],
          sources: [
            "Ancestry & Pennsylvania records"
          ]
        },
        "annie-eroh": {
          id: "annie-eroh",
          name: "Annie Eroh",
          shortName: "Annie Eroh",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandmother",
          years: "Pennsylvania",
          shortPlace: "Pennsylvania",
          confidence: "published",
          spouseId: "joseph-eroh",
          bio: [
            "Mother of William L. Eroh Sr."
          ],
          sources: [
            "Ancestry & Pennsylvania records"
          ]
        },
        "william-thirloway": {
          id: "william-thirloway",
          name: "William Thirloway",
          shortName: "William Thirloway",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandfather",
          years: "Pennsylvania",
          shortPlace: "Pennsylvania",
          confidence: "published",
          spouseId: "margaret-bowers",
          bio: [
            "Father of Elizabeth Thirloway."
          ],
          sources: [
            "Ancestry & Pennsylvania records"
          ]
        },
        "margaret-bowers": {
          id: "margaret-bowers",
          name: "Margaret Bowers",
          shortName: "Margaret Bowers",
          generationLabel: "2× Great-grandparents",
          relationLabel: "3× Great-grandmother",
          years: "Pennsylvania",
          shortPlace: "Pennsylvania",
          confidence: "published",
          spouseId: "william-thirloway",
          bio: [
            "Mother of Elizabeth Thirloway."
          ],
          sources: [
            "Ancestry & Pennsylvania records"
          ]
        }
      }
    }
  }
};
