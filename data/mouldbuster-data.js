/* Mouldbuster data: features (questions), taxa and sources. Edit this file to add taxa; ColonyCatcher reads the same file. */
window.MB_DATA = {
 "version": "2026-12-02",
 "features": [
  {
   "id": "form",
   "tab": "start",
   "label": "Growth form",
   "kind": "seg",
   "w": 4,
   "opts": [
    [
     "fil",
     "Filamentous"
    ],
    [
     "yeast",
     "Yeast-like"
    ]
   ]
  },
  {
   "id": "sept",
   "tab": "start",
   "label": "Hyphae",
   "kind": "seg",
   "w": 4,
   "opts": [
    [
     "sept",
     "Septate"
    ],
    [
     "coeno",
     "Few or no septa"
    ]
   ]
  },
  {
   "id": "pig",
   "tab": "start",
   "label": "Hyphae and spores",
   "kind": "seg",
   "w": 3,
   "opts": [
    [
     "pale",
     "Pale"
    ],
    [
     "dark",
     "Dark (brown–black)"
    ]
   ]
  },
  {
   "id": "spores",
   "tab": "start",
   "label": "Spores seen",
   "kind": "seg",
   "w": 0,
   "opts": [
    [
     "yes",
     "Yes"
    ],
    [
     "no",
     "No, sterile"
    ]
   ]
  },
  {
   "id": "colColour",
   "tab": "colony",
   "label": "Front colour",
   "kind": "select",
   "w": 1.5,
   "opts": [
    [
     "white",
     "White"
    ],
    [
     "cream",
     "Cream"
    ],
    [
     "blue-green",
     "Blue-green"
    ],
    [
     "grey-green",
     "Grey-green"
    ],
    [
     "green",
     "Green"
    ],
    [
     "yellow-green",
     "Yellow-green"
    ],
    [
     "yellow-brown",
     "Yellow-brown, olive-buff"
    ],
    [
     "pink",
     "Pink to lilac"
    ],
    [
     "brown",
     "Brown"
    ],
    [
     "olive-black",
     "Olive to olive-black"
    ],
    [
     "black",
     "Black"
    ],
    [
     "variable",
     "Variable, mixed"
    ]
   ]
  },
  {
   "id": "colReverse",
   "tab": "colony",
   "label": "Reverse",
   "kind": "select",
   "w": 1,
   "opts": [
    [
     "pale",
     "Pale, uncoloured"
    ],
    [
     "yellow",
     "Yellow"
    ],
    [
     "orange-red",
     "Orange to red"
    ],
    [
     "red-brown",
     "Red-brown"
    ],
    [
     "dark",
     "Dark, olive to black"
    ]
   ]
  },
  {
   "id": "texture",
   "tab": "colony",
   "label": "Texture",
   "kind": "select",
   "w": 1,
   "opts": [
    [
     "velvety",
     "Velvety"
    ],
    [
     "powdery",
     "Powdery"
    ],
    [
     "floccose",
     "Cottony, floccose"
    ],
    [
     "granular",
     "Granular"
    ],
    [
     "moist",
     "Moist, slimy"
    ]
   ]
  },
  {
   "id": "growth",
   "tab": "colony",
   "label": "Growth rate (7 days, 25 °C)",
   "kind": "select",
   "w": 1.5,
   "opts": [
    [
     "slow",
     "Slow, under about 30 mm"
    ],
    [
     "moderate",
     "Moderate"
    ],
    [
     "fast",
     "Fast, over about 45 mm"
    ]
   ]
  },
  {
   "id": "t37",
   "tab": "growth",
   "label": "Grows at 37 °C",
   "kind": "select",
   "w": 2,
   "opts": [
    [
     "yes",
     "Yes"
    ],
    [
     "no",
     "No"
    ]
   ]
  },
  {
   "id": "xero",
   "tab": "growth",
   "label": "Grows on dry media (DG18)",
   "kind": "select",
   "w": 2,
   "opts": [
    [
     "yes",
     "Yes, prefers them"
    ],
    [
     "no",
     "No"
    ]
   ]
  },
  {
   "id": "substrate",
   "tab": "growth",
   "label": "Found on",
   "kind": "chips",
   "w": 1.5,
   "opts": [
    [
     "wallpaper",
     "Wallpaper, paint"
    ],
    [
     "wood",
     "Wood"
    ],
    [
     "gypsum",
     "Gypsum board"
    ],
    [
     "paper",
     "Paper, cardboard"
    ],
    [
     "hvac",
     "Ventilation, dust"
    ],
    [
     "grout",
     "Grout, sealant"
    ],
    [
     "food",
     "Food residue"
    ]
   ]
  },
  {
   "id": "sporeForm",
   "tab": "sporeform",
   "label": "How the spores form",
   "kind": "select",
   "w": 3,
   "opts": [
    [
     "phialides",
     "Phialides: flask cells, spores in chains or heads"
    ],
    [
     "annellides",
     "Annellides: ringed tips that lengthen, chains"
    ],
    [
     "pores",
     "Through pores: dark, walled spores"
    ],
    [
     "chains-scars",
     "Branched chains with dark scars"
    ],
    [
     "arthro",
     "Hyphae breaking into segments"
    ],
    [
     "single",
     "Single spores budding from hyphae"
    ],
    [
     "fruiting",
     "Inside fruiting bodies"
    ]
   ]
  },
  {
   "id": "phialShape",
   "tab": "sporeform",
   "label": "Phialide shape",
   "kind": "select",
   "w": 2,
   "opts": [
    [
     "flask",
     "Flask-shaped, short neck"
    ],
    [
     "long-neck",
     "Cylindrical, long bent neck"
    ],
    [
     "awl",
     "Long, thin, awl-shaped"
    ]
   ]
  },
  {
   "id": "cpType",
   "tab": "conidiophore",
   "label": "Overall shape",
   "kind": "select",
   "w": 3,
   "opts": [
    [
     "penicillate",
     "Branched brush (penicillate)"
    ],
    [
     "vesicle",
     "Swollen vesicle at the tip"
    ],
    [
     "branched-chains",
     "Tree-like branched chains"
    ],
    [
     "solitary",
     "Single phialides on the hyphae"
    ],
    [
     "cushion",
     "Cushions (sporodochia)"
    ],
    [
     "simple",
     "Simple, unbranched"
    ],
    [
     "none",
     "No conidiophores"
    ]
   ]
  },
  {
   "id": "branching",
   "tab": "conidiophore",
   "label": "Branching (brush-like)",
   "kind": "select",
   "w": 2,
   "opts": [
    [
     "mono",
     "Monoverticillate"
    ],
    [
     "bi",
     "Biverticillate"
    ],
    [
     "ter",
     "Terverticillate"
    ],
    [
     "irregular",
     "Irregular, divergent"
    ]
   ]
  },
  {
   "id": "seriation",
   "tab": "conidiophore",
   "label": "On the vesicle",
   "kind": "select",
   "w": 2,
   "opts": [
    [
     "uni",
     "Phialides only (uniseriate)"
    ],
    [
     "bi",
     "Metulae and phialides (biseriate)"
    ]
   ]
  },
  {
   "id": "vesicleShape",
   "tab": "conidiophore",
   "label": "Vesicle shape",
   "kind": "select",
   "w": 2.5,
   "opts": [
    [
     "globose",
     "Globose, large"
    ],
    [
     "flask",
     "Flask- or club-shaped"
    ],
    [
     "small",
     "Small, variable"
    ]
   ]
  },
  {
   "id": "stipeWall",
   "tab": "conidiophore",
   "label": "Stipe wall",
   "kind": "select",
   "w": 1.5,
   "opts": [
    [
     "smooth",
     "Smooth"
    ],
    [
     "rough",
     "Rough"
    ]
   ]
  },
  {
   "id": "cShape",
   "tab": "conidia",
   "label": "Shape",
   "kind": "select",
   "w": 2,
   "opts": [
    [
     "globose",
     "Globose"
    ],
    [
     "subglobose",
     "Subglobose"
    ],
    [
     "ellipsoidal",
     "Ellipsoidal"
    ],
    [
     "cylindrical",
     "Cylindrical"
    ],
    [
     "lemon",
     "Lemon-shaped"
    ],
    [
     "club",
     "Club-shaped, beaked"
    ],
    [
     "canoe",
     "Canoe-shaped, curved"
    ]
   ]
  },
  {
   "id": "cWall",
   "tab": "conidia",
   "label": "Wall",
   "kind": "select",
   "w": 2,
   "opts": [
    [
     "smooth",
     "Smooth"
    ],
    [
     "finely-rough",
     "Finely rough"
    ],
    [
     "spiny",
     "Spiny (echinulate)"
    ],
    [
     "warted",
     "Warted"
    ]
   ]
  },
  {
   "id": "cLen",
   "tab": "conidia",
   "label": "Length, µm",
   "kind": "range",
   "w": 3
  },
  {
   "id": "cWid",
   "tab": "conidia",
   "label": "Width, µm",
   "kind": "range",
   "w": 3
  },
  {
   "id": "cSepta",
   "tab": "conidia",
   "label": "Septa",
   "kind": "select",
   "w": 2.5,
   "opts": [
    [
     "none",
     "None"
    ],
    [
     "transverse",
     "Cross walls only"
    ],
    [
     "muriform",
     "Cross and lengthwise walls"
    ]
   ]
  },
  {
   "id": "cArr",
   "tab": "conidia",
   "label": "Arranged in",
   "kind": "select",
   "w": 1.5,
   "opts": [
    [
     "dry-chains",
     "Dry chains"
    ],
    [
     "slimy-heads",
     "Slimy heads or masses"
    ],
    [
     "single",
     "Singly"
    ]
   ]
  },
  {
   "id": "sacType",
   "tab": "sporangia",
   "label": "Spore sacs",
   "kind": "select",
   "w": 3,
   "opts": [
    [
     "sporangium",
     "Round sporangium with a columella"
    ],
    [
     "sporangiola",
     "Small one-spored sporangiola on a vesicle"
    ],
    [
     "merosporangia",
     "Rod-shaped merosporangia"
    ]
   ]
  },
  {
   "id": "apophysis",
   "tab": "sporangia",
   "label": "Apophysis",
   "kind": "select",
   "w": 2,
   "opts": [
    [
     "none",
     "None or slight"
    ],
    [
     "funnel",
     "Funnel-shaped"
    ]
   ]
  },
  {
   "id": "rhizoids",
   "tab": "sporangia",
   "label": "Rhizoids",
   "kind": "select",
   "w": 2,
   "opts": [
    [
     "nodal",
     "Directly below the sporangiophores"
    ],
    [
     "internodal",
     "Between the sporangiophores"
    ],
    [
     "absent",
     "None"
    ]
   ]
  },
  {
   "id": "fbType",
   "tab": "fruiting",
   "label": "Fruiting body",
   "kind": "select",
   "w": 2.5,
   "opts": [
    [
     "none",
     "None seen"
    ],
    [
     "cleisto",
     "Closed ascoma (cleistothecium)"
    ],
    [
     "naked-asci",
     "Naked asci, no wall"
    ],
    [
     "perithecium",
     "Perithecium with hairs"
    ],
    [
     "pycnidium",
     "Pycnidium"
    ]
   ]
  },
  {
   "id": "extras",
   "tab": "fruiting",
   "label": "Also present",
   "kind": "chips",
   "w": 1.5,
   "opts": [
    [
     "hulle",
     "Hülle cells"
    ],
    [
     "sclerotia",
     "Sclerotia"
    ],
    [
     "chlamydo",
     "Chlamydospores"
    ],
    [
     "clamps",
     "Clamp connections"
    ]
   ]
  },
  {
   "id": "yColour",
   "tab": "yeast",
   "label": "Colony colour",
   "kind": "select",
   "w": 3,
   "opts": [
    [
     "cream",
     "Cream, white"
    ],
    [
     "pink",
     "Pink to salmon"
    ],
    [
     "black",
     "Black, or turning black"
    ]
   ]
  },
  {
   "id": "yCells",
   "tab": "yeast",
   "label": "Cells",
   "kind": "select",
   "w": 2,
   "opts": [
    [
     "budding",
     "Budding cells only"
    ],
    [
     "pseudo",
     "Budding cells and pseudohyphae"
    ],
    [
     "hyphae",
     "Budding cells and true hyphae"
    ]
   ]
  }
 ],
 "tabs": [
  [
   "colony",
   "Colony"
  ],
  [
   "growth",
   "Growth & substrate"
  ],
  [
   "sporeform",
   "Spore formation"
  ],
  [
   "conidiophore",
   "Conidiophore"
  ],
  [
   "conidia",
   "Conidia"
  ],
  [
   "sporangia",
   "Sporangia"
  ],
  [
   "fruiting",
   "Fruiting bodies"
  ],
  [
   "yeast",
   "Yeast cells"
  ]
 ],
 "taxa": [
  {
   "id": "pen-chrysogenum",
   "genus": "Penicillium",
   "epithet": "chrysogenum",
   "gbifKey": 3466349,
   "descriptor": "common green mould",
   "vern": {
    "nob": [
     "penicillinmugg"
    ]
   },
   "colony": {
    "color": "blue-green",
    "colorText": "Dull blue-green, velvety, white margin; often a yellow pigment diffuses into the agar; clear to yellowish exudate droplets.",
    "reverse": "Yellow to yellowish-brown.",
    "diamMm": "25–45 mm / 7d",
    "growth": "moderate"
   },
   "branch": "terverticillate–biverticillate (mixed)",
   "conidiophore": "Smooth-walled stipes, 200–300 µm.",
   "metulae": "3–5 per verticil, 10–15 × 3–3.5 µm.",
   "phialides": "Ampulliform, 8–11 × 2–2.5 µm.",
   "conidia": {
    "shape": "globose-subglobose",
    "orn": "smooth-finely-rough",
    "lenLo": 2.5,
    "lenHi": 3.5,
    "widLo": 2.5,
    "widHi": 3.5,
    "colorText": "Blue-green en masse, formed in long dry chains."
   },
   "thermo": false,
   "substrate": [
    "wallpaper",
    "food",
    "gypsum"
   ],
   "ecology": "One of the most common indoor moulds worldwide — damp wallpaper, dust, spoiled food. The species that yielded the original penicillin strain, though wild indoor isolates are not therapeutic sources.",
   "health": "Common allergen; low acute toxin concern relative to A. flavus/A. fumigatus.",
   "sev": "edible",
   "images": {
    "macro": [
     {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/223743132/original.jpeg",
      "label": "Field/substrate colony (medium unspecified — not a lab agar plate)",
      "license": "CC BY-NC 4.0",
      "credit": "Josh McGinnis, iNaturalist",
      "page": "https://www.inaturalist.org/observations/131474030"
     }
    ],
    "micro": [
     {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/459982091/original.jpeg",
      "label": "Penicillus — conidiophore with metulae & phialides",
      "license": "CC BY 4.0",
      "credit": "Bohan Jia, iNaturalist",
      "page": "https://api.gbif.org/v1/occurrence/5176978455"
     },
     {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/459982109/original.jpeg",
      "label": "Same series, second angle",
      "license": "CC BY 4.0",
      "credit": "Bohan Jia, iNaturalist",
      "page": "https://api.gbif.org/v1/occurrence/5176978455"
     }
    ]
   },
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": "blue-green",
    "colReverse": "yellow",
    "texture": "velvety",
    "growth": "moderate",
    "t37": "no",
    "substrate": [
     "wallpaper",
     "food",
     "gypsum"
    ],
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "penicillate",
    "branching": [
     "ter",
     "bi"
    ],
    "seriation": "none",
    "vesicleShape": "none",
    "stipeWall": "smooth",
    "cShape": [
     "globose",
     "subglobose"
    ],
    "cWall": [
     "smooth",
     "finely-rough"
    ],
    "cLen": [
     2.5,
     3.5
    ],
    "cWid": [
     2.5,
     3.5
    ],
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none"
   },
   "sources": [
    "visagie2014",
    "books"
   ]
  },
  {
   "id": "pen-expansum",
   "genus": "Penicillium",
   "epithet": "expansum",
   "gbifKey": 2597789,
   "descriptor": "blue mould rot",
   "vern": {
    "nob": [
     "eplepenselmugg"
    ]
   },
   "colony": {
    "color": "blue-green",
    "colorText": "Dull green to greyish turquoise, floccose, white margin, clear exudate.",
    "reverse": "Pale to yellowish, sometimes brownish.",
    "diamMm": "40–60 mm / 7d",
    "growth": "fast"
   },
   "branch": "terverticillate",
   "conidiophore": "Smooth, long stipes up to 500 µm.",
   "metulae": "3–6 per verticil, 12–18 × 3–3.5 µm.",
   "phialides": "Ampulliform, 7–10 × 2–2.5 µm.",
   "conidia": {
    "shape": "ellipsoidal",
    "orn": "smooth-finely-rough",
    "lenLo": 3,
    "lenHi": 3.5,
    "widLo": 2.8,
    "widHi": 3.2,
    "colorText": "Green, formed in long chains."
   },
   "thermo": false,
   "substrate": [
    "wood",
    "wallpaper",
    "food"
   ],
   "ecology": "Classic fruit blue-mould rot; indoors found on damp wood and wallpaper paste. Produces a strong musty odour and the mycotoxin patulin.",
   "health": "Patulin producer — avoid handling contaminated food/material without protection.",
   "sev": "toxic",
   "images": {
    "macro": [
     {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/390125812/original.jpg",
      "label": "Growing on stone fruit (natural substrate, not an agar plate)",
      "license": "CC BY 4.0",
      "credit": "Jared Shorma, iNaturalist",
      "page": "https://api.gbif.org/v1/occurrence/4875148875"
     }
    ],
    "micro": [
     {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/472125821/original.jpeg",
      "label": "Conidiophore, metulae & phialides (observer field notes)",
      "license": "CC BY-NC 4.0",
      "credit": "Tyson Ehlers, iNaturalist",
      "page": "https://api.gbif.org/v1/occurrence/5761054461"
     }
    ]
   },
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "blue-green",
     "grey-green"
    ],
    "colReverse": [
     "pale",
     "yellow"
    ],
    "texture": [
     "floccose",
     "velvety"
    ],
    "growth": "fast",
    "t37": "no",
    "substrate": [
     "wood",
     "wallpaper",
     "food"
    ],
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "penicillate",
    "branching": "ter",
    "seriation": "none",
    "vesicleShape": "none",
    "stipeWall": "smooth",
    "cShape": "ellipsoidal",
    "cWall": [
     "smooth",
     "finely-rough"
    ],
    "cLen": [
     3,
     3.5
    ],
    "cWid": [
     2.8,
     3.2
    ],
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none"
   },
   "sources": [
    "visagie2014",
    "books"
   ]
  },
  {
   "id": "pen-brevicompactum",
   "genus": "Penicillium",
   "epithet": "brevicompactum",
   "gbifKey": 2597936,
   "descriptor": "compact green mould",
   "vern": {},
   "colony": {
    "color": "blue-green",
    "colorText": "Dull green, velvety, radially furrowed, restricted/compact growth.",
    "reverse": "Cream to pale brown.",
    "diamMm": "20–30 mm / 7d",
    "growth": "slow"
   },
   "branch": "terverticillate (short, tightly packed columns)",
   "conidiophore": "Rough-walled stipes.",
   "metulae": "Short, 8–12 × 3 µm, densely packed.",
   "phialides": "Ampulliform, 7–9 × 2–2.5 µm.",
   "conidia": {
    "shape": "globose-subglobose",
    "orn": "finely-rough",
    "lenLo": 3,
    "lenHi": 3.5,
    "widLo": 3,
    "widHi": 3.5,
    "colorText": "Green."
   },
   "thermo": false,
   "substrate": [
    "wallpaper",
    "gypsum"
   ],
   "ecology": "Frequently isolated from damp building materials; its compact, slow-growing colony is the easiest field cue distinguishing it from the faster P. expansum.",
   "health": "Source of mycophenolic acid; moderate allergen.",
   "sev": "caution",
   "images": {
    "macro": [
     {
      "url": "https://mushroomobserver.org/images/1280/1880246.jpg",
      "label": "Colony (medium unspecified)",
      "license": "CC BY-NC 4.0",
      "credit": "pipsissewa, Mushroom Observer",
      "page": "https://mushroomobserver.org/obs/609282"
     }
    ],
    "micro": []
   },
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "blue-green",
     "grey-green"
    ],
    "colReverse": "pale",
    "texture": "velvety",
    "growth": "slow",
    "t37": "no",
    "substrate": [
     "wallpaper",
     "gypsum"
    ],
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "penicillate",
    "branching": "ter",
    "seriation": "none",
    "vesicleShape": "none",
    "stipeWall": "rough",
    "cShape": [
     "globose",
     "subglobose"
    ],
    "cWall": "finely-rough",
    "cLen": [
     3,
     3.5
    ],
    "cWid": [
     3,
     3.5
    ],
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none"
   },
   "sources": [
    "visagie2014",
    "books"
   ]
  },
  {
   "id": "pen-citrinum",
   "genus": "Penicillium",
   "epithet": "citrinum",
   "gbifKey": 2597681,
   "descriptor": "citrus mould",
   "vern": {},
   "colony": {
    "color": "yellow-green",
    "colorText": "Pale yellow-green to greyish-green, velvety-floccose, often a yellow diffusible pigment.",
    "reverse": "Yellow to brownish-orange.",
    "diamMm": "30–45 mm / 7d",
    "growth": "fast"
   },
   "branch": "biverticillate (occasionally terverticillate)",
   "conidiophore": "Smooth stipes.",
   "metulae": "Appressed/divaricate, 8–12 × 2.5–3 µm.",
   "phialides": "Ampulliform, 7–9 × 2 µm.",
   "conidia": {
    "shape": "subglobose-ellipsoidal",
    "orn": "smooth",
    "lenLo": 2.5,
    "lenHi": 3,
    "widLo": 2.5,
    "widHi": 3,
    "colorText": "Formed in loose columns."
   },
   "thermo": false,
   "substrate": [
    "hvac",
    "food",
    "wallpaper"
   ],
   "ecology": "Very common in indoor dust and on stored grain; frequently recovered from HVAC filters.",
   "health": "Citrinin (nephrotoxic mycotoxin) producer.",
   "sev": "toxic",
   "images": {
    "macro": [
     {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/246781982/original.jpg",
      "label": "Colony (medium unspecified)",
      "license": "CC BY-NC 4.0",
      "credit": "bobasil, iNaturalist",
      "page": "https://www.inaturalist.org/observations/143853527"
     }
    ],
    "micro": []
   },
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "yellow-green",
     "grey-green"
    ],
    "colReverse": [
     "yellow",
     "orange-red"
    ],
    "texture": [
     "velvety",
     "floccose"
    ],
    "growth": [
     "moderate",
     "fast"
    ],
    "substrate": [
     "hvac",
     "food",
     "wallpaper"
    ],
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "penicillate",
    "branching": "bi",
    "seriation": "none",
    "vesicleShape": "none",
    "stipeWall": "smooth",
    "cShape": [
     "subglobose",
     "ellipsoidal"
    ],
    "cWall": "smooth",
    "cLen": [
     2.5,
     3
    ],
    "cWid": [
     2.5,
     3
    ],
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none"
   },
   "sources": [
    "visagie2014",
    "books"
   ]
  },
  {
   "id": "asp-niger",
   "genus": "Aspergillus",
   "epithet": "niger",
   "gbifKey": 3465658,
   "descriptor": "black mould",
   "vern": {
    "eng": [
     "Black Mold"
    ],
    "swe": [
     "svart borstmögel",
     "svartmögel"
    ],
    "nob": [
     "svartstrålemugg"
    ]
   },
   "colony": {
    "color": "black",
    "colorText": "White-to-yellow basal felt densely covered by black conidial heads; granular, appears black/dark-brown en masse.",
    "reverse": "Pale to yellowish, uncoloured.",
    "diamMm": "60–70 mm / 7d",
    "growth": "fast"
   },
   "branch": "biseriate, radiate becoming loosely columnar",
   "conidiophore": "Smooth, hyaline stipe darkening toward the vesicle.",
   "metulae": "15–25 × 4.5–6 µm, brown, cover entire vesicle.",
   "phialides": "7–9 × 3–3.5 µm.",
   "conidia": {
    "shape": "globose-subglobose",
    "orn": "echinulate",
    "lenLo": 3.5,
    "lenHi": 5,
    "widLo": 3.5,
    "widHi": 5,
    "colorText": "Dark brown to black, strongly rough-walled."
   },
   "thermo": false,
   "substrate": [
    "grout",
    "hvac",
    "gypsum",
    "wood"
   ],
   "ecology": "Extremely common worldwide — damp basements, bathroom grout, HVAC systems. Often the species behind visually 'black mould' reports, though frequently confused with Stachybotrys chartarum, an unrelated and slower-growing genus.",
   "vesicle": "Globose, large, 45–75 µm.",
   "health": "Common allergen; can cause otomycosis and, rarely, invasive disease in immunocompromised people.",
   "sev": "caution",
   "images": {
    "macro": [
     {
      "url": "https://phil.cdc.gov/PHIL_Images/23019/23019_lores.jpg",
      "label": "Culture, Sabouraud dextrose agar (SDA), 11 days",
      "license": "Public domain (US Govt/CDC)",
      "credit": "CDC/Dr. Hilliard F. Hardin",
      "page": "https://phil.cdc.gov/Details.aspx?pid=23019"
     }
    ],
    "micro": [
     {
      "url": "https://phil.cdc.gov/PHIL_Images/3964/3964_lores.jpg",
      "label": "Conidiophore & conidial head",
      "license": "Public domain",
      "credit": "CDC/Dr. Lucille K. Georg",
      "page": "https://phil.cdc.gov/Details.aspx?pid=3964"
     },
     {
      "url": "https://phil.cdc.gov/PHIL_Images/23077/23077_lores.jpg",
      "label": "Conidiophore, vesicle, metulae & phialides (100×)",
      "license": "Public domain",
      "credit": "CDC/Dr. Hilliard F. Hardin",
      "page": "https://phil.cdc.gov/Details.aspx?pid=23077"
     }
    ]
   },
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": "black",
    "colReverse": "pale",
    "texture": "granular",
    "growth": "fast",
    "t37": "yes",
    "substrate": [
     "grout",
     "hvac",
     "gypsum",
     "wood"
    ],
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "vesicle",
    "branching": "none",
    "seriation": "bi",
    "vesicleShape": "globose",
    "stipeWall": "smooth",
    "cShape": [
     "globose",
     "subglobose"
    ],
    "cWall": [
     "spiny",
     "warted"
    ],
    "cLen": [
     3.5,
     5
    ],
    "cWid": [
     3.5,
     5
    ],
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none"
   },
   "sources": [
    "samson2014",
    "books"
   ]
  },
  {
   "id": "asp-fumigatus",
   "genus": "Aspergillus",
   "epithet": "fumigatus",
   "gbifKey": 5260010,
   "descriptor": "smoke-grey mould",
   "vern": {
    "nob": [
     "grønn strålemugg"
    ]
   },
   "colony": {
    "color": "blue-green",
    "colorText": "Blue-green to grey-green, suede-like/velvety, darkening with age.",
    "reverse": "Uncoloured to pale.",
    "diamMm": "40–65 mm / 7d",
    "growth": "fast"
   },
   "branch": "uniseriate, compact columnar heads",
   "conidiophore": "Short, smooth stipe with a flask/clavate vesicle, fertile only on the upper ⅔.",
   "metulae": "None (uniseriate — phialides sit directly on the vesicle).",
   "phialides": "6–8 × 2–2.5 µm, directly on vesicle.",
   "conidia": {
    "shape": "globose-subglobose",
    "orn": "finely-rough",
    "lenLo": 2.5,
    "lenHi": 3,
    "widLo": 2.5,
    "widHi": 3,
    "colorText": "Green, in long chains."
   },
   "thermo": true,
   "substrate": [
    "hvac",
    "wood",
    "gypsum"
   ],
   "ecology": "Thermotolerant — grows up to 50–55°C, so it favours warm, humid microhabitats: compost, insulation, HVAC ducts, decaying organic building material.",
   "vesicle": "Flask-shaped, 20–30 µm.",
   "health": "Clinically the most important indoor Aspergillus — causal agent of invasive and allergic aspergillosis in immunocompromised or asthmatic/CF patients. Any suspected colony should be handled with care and confirmed by a lab.",
   "sev": "deadly",
   "images": {
    "macro": [
     {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/512331745/original.jpg",
      "label": "Culture, malt extract agar (MEA — per observer field notes)",
      "license": "CC BY-NC 4.0",
      "credit": "shawn_nasty, iNaturalist",
      "page": "https://www.inaturalist.org/observations/284916826"
     }
    ],
    "micro": [
     {
      "url": "https://phil.cdc.gov/PHIL_Images/25204/25204_lores.jpg",
      "label": "Conidiophore & conidial head, pure culture",
      "license": "Public domain",
      "credit": "CDC/Dr. Libero Ajello",
      "page": "https://phil.cdc.gov/Details.aspx?pid=25204"
     },
     {
      "url": "https://phil.cdc.gov/PHIL_Images/300/300_lores.jpg",
      "label": "Conidiophore with phialides, scattered conidia",
      "license": "Public domain",
      "credit": "CDC",
      "page": "https://phil.cdc.gov/Details.aspx?pid=300"
     }
    ]
   },
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "blue-green",
     "grey-green"
    ],
    "colReverse": "pale",
    "texture": "velvety",
    "growth": "fast",
    "t37": "yes",
    "substrate": [
     "hvac",
     "wood",
     "gypsum"
    ],
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "vesicle",
    "branching": "none",
    "seriation": "uni",
    "vesicleShape": "flask",
    "stipeWall": "smooth",
    "cShape": [
     "globose",
     "subglobose"
    ],
    "cWall": [
     "finely-rough",
     "smooth"
    ],
    "cLen": [
     2.5,
     3
    ],
    "cWid": [
     2.5,
     3
    ],
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none",
    "extras": []
   },
   "sources": [
    "samson2014",
    "books"
   ]
  },
  {
   "id": "asp-flavus",
   "genus": "Aspergillus",
   "epithet": "flavus",
   "gbifKey": 5259820,
   "descriptor": "yellow-green mould",
   "vern": {
    "swe": [
     "gult borstmögel"
    ],
    "nob": [
     "gulgrønn strålemugg",
     "lumsk strålemugg"
    ]
   },
   "colony": {
    "color": "yellow-green",
    "colorText": "Granular, flat, yellow at first becoming bright-to-dark yellow-green with age, radial grooves.",
    "reverse": "Uncoloured to reddish-brown.",
    "diamMm": "60–70 mm / 7d",
    "growth": "fast"
   },
   "branch": "biseriate (some uniseriate heads), radiate splitting into loose columns",
   "conidiophore": "Coarsely roughened, colourless stipe.",
   "metulae": "Cover upper ⅔–¾ of vesicle, 6–10 × 3–4 µm.",
   "phialides": "6–10 × 3–3.5 µm.",
   "conidia": {
    "shape": "globose-subglobose",
    "orn": "echinulate",
    "lenLo": 3,
    "lenHi": 6,
    "widLo": 3,
    "widHi": 6,
    "colorText": "Pale green, conspicuously spiny (echinulate). Some strains form brownish sclerotia."
   },
   "thermo": false,
   "substrate": [
    "food",
    "hvac",
    "wallpaper"
   ],
   "ecology": "Common on stored grain/food residue and in HVAC dust; less specifically a 'damp building' species than the others here — often arrives with food waste or organic debris.",
   "vesicle": "Subglobose, 25–45 µm.",
   "health": "Aflatoxin producer — a potent carcinogen. Treat suspected colonies as a priority for lab confirmation and remediation, particularly near food-prep areas.",
   "sev": "deadly",
   "images": {
    "macro": [
     {
      "url": "https://phil.cdc.gov/PHIL_Images/21720/21720_lores.jpg",
      "label": "Culture, Sabouraud dextrose agar (SDA)",
      "license": "Public domain",
      "credit": "CDC/Dr. Lucille K. Georg",
      "page": "https://phil.cdc.gov/Details.aspx?pid=21720"
     },
     {
      "url": "https://phil.cdc.gov/PHIL_Images/19546/19546_lores.jpg",
      "label": "Culture, Sabouraud dextrose agar (SDA)",
      "license": "Public domain",
      "credit": "CDC/Dr. Hardin",
      "page": "https://phil.cdc.gov/details.aspx?pid=19546"
     }
    ],
    "micro": [
     {
      "url": "https://phil.cdc.gov/PHIL_Images/4299/4299_lores.jpg",
      "label": "Coarsely roughened conidiophore with metulae & phialides",
      "license": "Public domain",
      "credit": "CDC/Dr. Libero Ajello",
      "page": "https://phil.cdc.gov/Details.aspx?pid=4299"
     }
    ]
   },
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": "yellow-green",
    "colReverse": [
     "pale",
     "red-brown"
    ],
    "texture": "granular",
    "growth": "fast",
    "t37": "yes",
    "substrate": [
     "food",
     "hvac",
     "wallpaper"
    ],
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "vesicle",
    "branching": "none",
    "seriation": [
     "bi",
     "uni"
    ],
    "vesicleShape": "globose",
    "stipeWall": "rough",
    "cShape": [
     "globose",
     "subglobose"
    ],
    "cWall": "spiny",
    "cLen": [
     3,
     6
    ],
    "cWid": [
     3,
     6
    ],
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none",
    "extras": [
     "sclerotia"
    ]
   },
   "sources": [
    "samson2014",
    "books"
   ]
  },
  {
   "id": "asp-versicolor",
   "genus": "Aspergillus",
   "epithet": "versicolor",
   "gbifKey": 5259999,
   "descriptor": "damp-indicator mould",
   "vern": {
    "nob": [
     "fuktstrålemugg"
    ]
   },
   "colony": {
    "color": "variable",
    "colorText": "Highly variable ('versicolor'): pale green, greenish-beige, pinkish-green, salmon, or dark green, often with pink-to-reddish-brown exudate.",
    "reverse": "Reddish to uncoloured.",
    "diamMm": "15–30 mm / 7d",
    "growth": "slow"
   },
   "branch": "biseriate, loosely radiate",
   "conidiophore": "120–700 µm, hyaline to pale brown, smooth, brittle — tends to break during mounting (useful handling cue).",
   "metulae": "Cover most of a small vesicle.",
   "phialides": "Cover most of vesicle surface alongside metulae.",
   "conidia": {
    "shape": "globose",
    "orn": "finely-rough",
    "lenLo": 2.5,
    "lenHi": 3,
    "widLo": 2.5,
    "widHi": 3,
    "colorText": "Fine to distinctly roughened."
   },
   "thermo": false,
   "substrate": [
    "wallpaper",
    "gypsum",
    "wood"
   ],
   "ecology": "A xerophilic species — tolerates lower water activity than most indoor moulds, so it's one of the earliest and most reliable indicator species for chronic, low-level damp (as opposed to a single flood event). Growth restricted above 35°C.",
   "vesicle": "Small, 9–16 µm, variably shaped.",
   "health": "Common allergen; often used as a marker of water damage in building surveys.",
   "sev": "caution",
   "images": {
    "macro": [
     {
      "url": "https://data.landcareresearch.co.nz/Image/62VN/NZVH",
      "label": "Herbarium specimen photo (not a culture plate)",
      "license": "CC BY 4.0",
      "credit": "H. Cook, Manaaki Whenua – Landcare Research (NZ)",
      "page": "https://api.gbif.org/v1/occurrence/1135796667"
     }
    ],
    "micro": [
     {
      "url": "https://phil.cdc.gov/PHIL_Images/19407/19407_lores.jpg",
      "label": "Conidial head — biseriate metulae & phialides (475×)",
      "license": "Public domain",
      "credit": "CDC/Dr. Lucille K. Georg",
      "page": "https://phil.cdc.gov/Details.aspx?pid=19407"
     }
    ]
   },
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": "variable",
    "colReverse": [
     "orange-red",
     "red-brown",
     "pale"
    ],
    "texture": "velvety",
    "growth": "slow",
    "t37": "no",
    "xero": "yes",
    "substrate": [
     "wallpaper",
     "gypsum",
     "wood"
    ],
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "vesicle",
    "branching": "none",
    "seriation": "bi",
    "vesicleShape": "small",
    "stipeWall": "smooth",
    "cShape": "globose",
    "cWall": "finely-rough",
    "cLen": [
     2.5,
     3
    ],
    "cWid": [
     2.5,
     3
    ],
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none",
    "extras": [
     "hulle"
    ]
   },
   "sources": [
    "samson2014",
    "books"
   ]
  },
  {
   "id": "pae-variotii",
   "genus": "Paecilomyces",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": "yellow-brown",
    "colReverse": [
     "pale",
     "yellow"
    ],
    "texture": "powdery",
    "growth": "fast",
    "t37": "yes",
    "sporeForm": "phialides",
    "phialShape": "long-neck",
    "cpType": [
     "penicillate",
     "solitary"
    ],
    "branching": "irregular",
    "seriation": "none",
    "vesicleShape": "none",
    "stipeWall": "smooth",
    "cShape": [
     "ellipsoidal",
     "cylindrical"
    ],
    "cWall": "smooth",
    "cLen": [
     2.5,
     5
    ],
    "cWid": [
     1.5,
     3.5
    ],
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": [
     "none",
     "naked-asci"
    ],
    "extras": [
     "chlamydo"
    ]
   },
   "sources": [
    "houbraken2020",
    "books"
   ],
   "note": "Fast, yellow-brown to olive-buff colonies. Irregularly branched conidiophores with cylindrical phialides tapering into long, bent necks; chains of ellipsoidal conidia. Grows at 37 °C and above. Heat-resistant ascospores in the sexual state.",
   "epithet": "variotii",
   "synonyms": [
    "Byssochlamys (sexual state)"
   ]
  },
  {
   "id": "gen-penicillium",
   "genus": "Penicillium",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "blue-green",
     "grey-green",
     "yellow-green",
     "green",
     "white"
    ],
    "growth": [
     "slow",
     "moderate",
     "fast"
    ],
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "penicillate",
    "branching": [
     "mono",
     "bi",
     "ter"
    ],
    "seriation": "none",
    "vesicleShape": "none",
    "stipeWall": [
     "smooth",
     "rough"
    ],
    "cShape": [
     "globose",
     "subglobose",
     "ellipsoidal"
    ],
    "cWall": [
     "smooth",
     "finely-rough",
     "spiny"
    ],
    "cLen": [
     2,
     5
    ],
    "cWid": [
     2,
     4.5
    ],
    "cSepta": "none",
    "cArr": "dry-chains"
   },
   "sources": [
    "visagie2014"
   ],
   "note": "Brush-like (penicillate) conidiophores: phialides in whorls on metulae and branches, conidia in long dry chains. Mostly green colonies. Report as Penicillium sp. when the species can't be pinned down."
  },
  {
   "id": "gen-aspergillus",
   "genus": "Aspergillus",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "blue-green",
     "grey-green",
     "yellow-green",
     "green",
     "black",
     "white",
     "yellow-brown",
     "variable"
    ],
    "growth": [
     "slow",
     "moderate",
     "fast"
    ],
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "vesicle",
    "branching": "none",
    "seriation": [
     "uni",
     "bi"
    ],
    "vesicleShape": [
     "globose",
     "flask",
     "small"
    ],
    "stipeWall": [
     "smooth",
     "rough"
    ],
    "cShape": [
     "globose",
     "subglobose",
     "ellipsoidal"
    ],
    "cWall": [
     "smooth",
     "finely-rough",
     "spiny"
    ],
    "cLen": [
     2,
     6
    ],
    "cWid": [
     2,
     6
    ],
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": [
     "none",
     "cleisto"
    ],
    "extras": [
     "hulle",
     "sclerotia"
    ]
   },
   "sources": [
    "samson2014",
    "houbraken2020"
   ],
   "note": "Unbranched stipe ending in a swollen vesicle, carrying phialides directly (uniseriate) or on metulae (biseriate); conidia in dry chains. Sexual states once named Eurotium, Emericella and Neosartorya are now all Aspergillus.",
   "synonyms": [
    "Eurotium",
    "Emericella",
    "Neosartorya"
   ]
  },
  {
   "id": "gen-talaromyces",
   "genus": "Talaromyces",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "yellow-green",
     "grey-green",
     "green",
     "yellow-brown"
    ],
    "colReverse": [
     "red-brown",
     "orange-red",
     "yellow"
    ],
    "growth": [
     "slow",
     "moderate"
    ],
    "sporeForm": "phialides",
    "phialShape": [
     "awl",
     "flask"
    ],
    "cpType": "penicillate",
    "branching": "bi",
    "seriation": "none",
    "vesicleShape": "none",
    "cShape": [
     "ellipsoidal",
     "subglobose"
    ],
    "cWall": [
     "smooth",
     "finely-rough"
    ],
    "cLen": [
     2,
     4.5
    ],
    "cWid": [
     1.5,
     3.5
    ],
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": [
     "none",
     "cleisto"
    ]
   },
   "sources": [
    "houbraken2020"
   ],
   "note": "Penicillium-like, but usually biverticillate with narrow, pointed phialides; colonies often with yellow or red pigments. Formerly Penicillium subgenus Biverticillium.",
   "synonyms": [
    "Penicillium subgen. Biverticillium"
   ]
  },
  {
   "id": "gen-sarocladium",
   "genus": "Acremonium / Sarocladium",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "white",
     "pink",
     "cream"
    ],
    "texture": [
     "moist",
     "floccose"
    ],
    "growth": [
     "slow",
     "moderate"
    ],
    "sporeForm": "phialides",
    "phialShape": "awl",
    "cpType": "solitary",
    "branching": "none",
    "seriation": "none",
    "vesicleShape": "none",
    "cShape": [
     "ellipsoidal",
     "cylindrical"
    ],
    "cWall": "smooth",
    "cLen": [
     3,
     7
    ],
    "cWid": [
     1,
     2.5
    ],
    "cSepta": "none",
    "cArr": [
     "slimy-heads",
     "dry-chains"
    ],
    "fbType": "none"
   },
   "sources": [
    "summerbell2011"
   ],
   "note": "Slow, moist or felty white to pink colonies. Long, thin, awl-shaped phialides arise singly from the hyphae; small one-celled conidia in slimy heads. Acremonium strictum is now Sarocladium strictum.",
   "synonyms": [
    "Acremonium strictum → Sarocladium strictum"
   ]
  },
  {
   "id": "gen-didymella",
   "genus": "Phoma / Didymella",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": [
     "pale",
     "dark"
    ],
    "colColour": [
     "olive-black",
     "grey-green",
     "white",
     "brown"
    ],
    "growth": [
     "moderate",
     "fast"
    ],
    "sporeForm": "fruiting",
    "cpType": "none",
    "fbType": "pycnidium",
    "cShape": [
     "ellipsoidal",
     "cylindrical"
    ],
    "cWall": "smooth",
    "cLen": [
     3,
     8
    ],
    "cWid": [
     1.5,
     3.5
    ],
    "cSepta": [
     "none",
     "transverse"
    ],
    "cArr": "slimy-heads"
   },
   "sources": [
    "chen2015"
   ],
   "note": "Conidia form inside dark, flask-shaped pycnidia and ooze out in slimy masses. Most indoor 'Phoma' are now placed in Didymella, Epicoccum and related genera.",
   "synonyms": [
    "Phoma (in part)"
   ]
  },
  {
   "id": "gen-cladosporium",
   "genus": "Cladosporium",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "dark",
    "colColour": [
     "olive-black",
     "green",
     "grey-green"
    ],
    "colReverse": "dark",
    "texture": [
     "velvety",
     "powdery"
    ],
    "growth": [
     "slow",
     "moderate"
    ],
    "sporeForm": "chains-scars",
    "cpType": "branched-chains",
    "fbType": "none",
    "cShape": [
     "ellipsoidal",
     "lemon",
     "cylindrical"
    ],
    "cWall": [
     "smooth",
     "finely-rough",
     "warted"
    ],
    "cLen": [
     3,
     12
    ],
    "cWid": [
     2,
     5
    ],
    "cSepta": [
     "none",
     "transverse"
    ],
    "cArr": "dry-chains"
   },
   "sources": [
    "bensch2012"
   ],
   "note": "Olive-green to olive-black velvety colonies. Branched, tree-like chains of brown conidia, each with darkened, thickened scars where it was attached. The C. cladosporioides, C. herbarum and C. sphaerospermum complexes are the common indoor ones.",
   "synonyms": [
    "C. cladosporioides s.l.",
    "C. herbarum s.l.",
    "C. sphaerospermum s.l."
   ]
  },
  {
   "id": "gen-alternaria",
   "genus": "Alternaria",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "dark",
    "colColour": [
     "olive-black",
     "grey-green",
     "brown"
    ],
    "colReverse": "dark",
    "texture": [
     "floccose",
     "velvety"
    ],
    "growth": "fast",
    "sporeForm": "pores",
    "cpType": "simple",
    "fbType": "none",
    "cShape": "club",
    "cWall": [
     "smooth",
     "warted"
    ],
    "cLen": [
     18,
     60
    ],
    "cWid": [
     7,
     18
    ],
    "cSepta": "muriform",
    "cArr": [
     "dry-chains",
     "single"
    ]
   },
   "sources": [
    "woudenberg2013"
   ],
   "note": "Fast, grey-olive to black colonies. Large brown club-shaped conidia with a beak, divided by both cross and lengthwise walls, often in chains. Ulocladium and several other genera are now part of Alternaria.",
   "synonyms": [
    "Ulocladium",
    "Embellisia"
   ]
  },
  {
   "id": "gen-chaetomium",
   "genus": "Chaetomium",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": [
     "pale",
     "dark"
    ],
    "colColour": [
     "olive-black",
     "grey-green",
     "white"
    ],
    "growth": "fast",
    "substrate": [
     "paper",
     "gypsum",
     "wallpaper"
    ],
    "sporeForm": "fruiting",
    "cpType": "none",
    "fbType": "perithecium",
    "cShape": "lemon",
    "cWall": "smooth",
    "cLen": [
     7,
     12
    ],
    "cWid": [
     6,
     9
    ],
    "cSepta": "none",
    "cArr": "single"
   },
   "sources": [
    "wang2016"
   ],
   "note": "Grows on cellulose-rich materials such as paper and gypsum board. Dark, hairy perithecia, often visible by eye; brown, lemon-shaped ascospores ooze out in a mass. Sizes are for the ascospores."
  },
  {
   "id": "gen-fusarium",
   "genus": "Fusarium",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "white",
     "pink"
    ],
    "colReverse": [
     "pale",
     "orange-red",
     "red-brown"
    ],
    "texture": "floccose",
    "growth": "fast",
    "sporeForm": "phialides",
    "phialShape": [
     "flask",
     "awl"
    ],
    "cpType": [
     "cushion",
     "solitary"
    ],
    "fbType": "none",
    "cShape": [
     "canoe",
     "ellipsoidal"
    ],
    "cWall": "smooth",
    "cLen": [
     15,
     60
    ],
    "cWid": [
     3,
     6
    ],
    "cSepta": [
     "transverse",
     "none"
    ],
    "cArr": "slimy-heads",
    "extras": [
     "chlamydo"
    ]
   },
   "sources": [
    "crous2021"
   ],
   "note": "Fast, cottony white, pink or purple colonies. Canoe-shaped macroconidia with several cross walls, often from cushion-like sporodochia; small one-celled microconidia in slimy heads in many species. Sizes are for the macroconidia."
  },
  {
   "id": "gen-scopulariopsis",
   "genus": "Scopulariopsis",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "white",
     "cream",
     "yellow-brown",
     "brown"
    ],
    "texture": "powdery",
    "growth": "moderate",
    "sporeForm": "annellides",
    "cpType": [
     "penicillate",
     "solitary"
    ],
    "fbType": [
     "none",
     "perithecium"
    ],
    "cShape": [
     "globose",
     "subglobose",
     "lemon"
    ],
    "cWall": [
     "smooth",
     "finely-rough",
     "warted"
    ],
    "cLen": [
     4,
     9
    ],
    "cWid": [
     4,
     8
    ],
    "cSepta": "none",
    "cArr": "dry-chains"
   },
   "sources": [
    "sandoval2016"
   ],
   "note": "Powdery, buff to brown colonies. Annellides (ringed, lengthening tips) give chains of fairly large, often rough conidia with a flattened base. Dark relatives belong to Microascus.",
   "synonyms": [
    "Microascus (sexual relatives)"
   ]
  },
  {
   "id": "gen-aureobasidium",
   "genus": "Aureobasidium",
   "rank": "genus",
   "f": {
    "form": "yeast",
    "pig": [
     "pale",
     "dark"
    ],
    "colColour": [
     "cream",
     "pink",
     "black"
    ],
    "texture": "moist",
    "growth": "fast",
    "yColour": [
     "cream",
     "pink",
     "black"
    ],
    "yCells": "hyphae",
    "sporeForm": "single",
    "cShape": [
     "ellipsoidal",
     "cylindrical"
    ],
    "cWall": "smooth",
    "cLen": [
     7,
     17
    ],
    "cWid": [
     3.5,
     7
    ]
   },
   "sources": [
    "zalar2008"
   ],
   "note": "Smooth, slimy, cream to pink colonies that turn black with age. Yeast-like budding cells together with true hyphae, which form conidia directly from their sides."
  },
  {
   "id": "gen-rhodotorula",
   "genus": "Rhodotorula",
   "rank": "genus",
   "f": {
    "form": "yeast",
    "pig": "pale",
    "colColour": [
     "pink"
    ],
    "texture": "moist",
    "yColour": "pink",
    "yCells": [
     "budding",
     "pseudo"
    ]
   },
   "sources": [
    "wang2015"
   ],
   "note": "Smooth, moist, pink to salmon-red yeast colonies. Budding cells, no true hyphae. Reported with the yeasts.",
   "synonyms": [
    "Gær (yeast)"
   ]
  },
  {
   "id": "gen-wallemia",
   "genus": "Wallemia",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": [
     "pale",
     "dark"
    ],
    "colColour": "brown",
    "texture": "powdery",
    "growth": "slow",
    "xero": "yes",
    "sporeForm": "arthro",
    "cpType": "simple",
    "fbType": "none",
    "cShape": [
     "globose",
     "subglobose"
    ],
    "cWall": [
     "smooth",
     "finely-rough"
    ],
    "cLen": [
     2,
     4
    ],
    "cWid": [
     2,
     4
    ],
    "cSepta": "none",
    "cArr": "dry-chains"
   },
   "sources": [
    "zalar2005"
   ],
   "note": "Small, slow, brown powdery colonies; one of the most xerophilic fungi known, so it grows best on dry media (DG18 or high-salt/high-sugar agar). Fertile hyphae break up into tiny cube-shaped conidia, usually four per unit."
  },
  {
   "id": "gen-mucor",
   "genus": "Mucor",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "coeno",
    "pig": "pale",
    "colColour": [
     "white",
     "grey-green",
     "brown"
    ],
    "texture": "floccose",
    "growth": "fast",
    "sacType": "sporangium",
    "apophysis": "none",
    "rhizoids": "absent"
   },
   "sources": [
    "walther2013"
   ],
   "note": "Fast, tall, cottony white to grey colonies. Wide hyphae with few septa; round sporangia with a columella, no apophysis and no rhizoids."
  },
  {
   "id": "gen-rhizopus",
   "genus": "Rhizopus",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "coeno",
    "pig": "pale",
    "colColour": [
     "white",
     "grey-green",
     "brown"
    ],
    "texture": "floccose",
    "growth": "fast",
    "sacType": "sporangium",
    "apophysis": "none",
    "rhizoids": "nodal",
    "t37": [
     "yes",
     "no"
    ]
   },
   "sources": [
    "walther2013"
   ],
   "note": "Very fast, coarse cottony colonies that fill the plate in a few days. Stolons with root-like rhizoids directly below each cluster of sporangiophores; large dark sporangia."
  },
  {
   "id": "gen-absidia",
   "genus": "Absidia / Lichtheimia",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "coeno",
    "pig": "pale",
    "colColour": [
     "white",
     "grey-green"
    ],
    "texture": "floccose",
    "growth": "fast",
    "sacType": "sporangium",
    "apophysis": "funnel",
    "rhizoids": "internodal"
   },
   "sources": [
    "walther2013"
   ],
   "note": "Cottony grey colonies. Small pear-shaped sporangia sitting on a funnel-shaped swelling (apophysis); rhizoids form between, not below, the sporangiophores. Absidia corymbifera is now Lichtheimia corymbifera, which grows at 37 °C.",
   "synonyms": [
    "Absidia corymbifera → Lichtheimia corymbifera"
   ]
  },
  {
   "id": "gen-cunninghamella",
   "genus": "Cunninghamella",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "coeno",
    "pig": "pale",
    "colColour": [
     "white",
     "grey-green"
    ],
    "texture": "floccose",
    "growth": "fast",
    "sacType": "sporangiola",
    "apophysis": "none",
    "rhizoids": [
     "absent",
     "internodal"
    ]
   },
   "sources": [
    "walther2013"
   ],
   "note": "Cottony white to grey colonies. Branches end in round vesicles covered with one-spored, often spiny sporangiola."
  },
  {
   "id": "gen-syncephalastrum",
   "genus": "Syncephalastrum",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "coeno",
    "pig": "pale",
    "colColour": [
     "white",
     "grey-green"
    ],
    "texture": "floccose",
    "growth": "fast",
    "sacType": "merosporangia",
    "apophysis": "none"
   },
   "sources": [
    "walther2013"
   ],
   "note": "Fast grey colonies. Swollen sporangiophore tips carry rod-shaped merosporangia, each holding a single row of spores. At low power it can look like an Aspergillus head."
  }
 ],
 "sources": {
  "visagie2014": {
   "cite": "Visagie et al. 2014, Identification and nomenclature of the genus Penicillium. Stud Mycol 78:343–371",
   "doi": "10.1016/j.simyco.2014.09.001"
  },
  "samson2014": {
   "cite": "Samson et al. 2014, Phylogeny, identification and nomenclature of the genus Aspergillus. Stud Mycol 78:141–173",
   "doi": "10.1016/j.simyco.2014.07.004"
  },
  "houbraken2020": {
   "cite": "Houbraken et al. 2020, Classification of Aspergillus, Penicillium, Talaromyces and related genera (Eurotiales). Stud Mycol 95:5–169",
   "doi": "10.1016/j.simyco.2020.05.002"
  },
  "summerbell2011": {
   "cite": "Summerbell et al. 2011, Acremonium phylogenetic overview and revision of Gliomastix, Sarocladium, and Trichothecium. Stud Mycol 68:139–162",
   "doi": "10.3114/sim.2011.68.06"
  },
  "chen2015": {
   "cite": "Chen et al. 2015, Resolving the Phoma enigma. Stud Mycol 82:137–217",
   "doi": "10.1016/j.simyco.2015.10.003"
  },
  "bensch2012": {
   "cite": "Bensch et al. 2012, The genus Cladosporium. Stud Mycol 72:1–401",
   "doi": "10.3114/sim0003"
  },
  "walther2013": {
   "cite": "Walther et al. 2013, DNA barcoding in Mucorales: an inventory of biodiversity. Persoonia 30:11–47",
   "doi": "10.3767/003158513X665070"
  },
  "woudenberg2013": {
   "cite": "Woudenberg et al. 2013, Alternaria redefined. Stud Mycol 75:171–212",
   "doi": "10.3114/sim0015"
  },
  "wang2016": {
   "cite": "Wang et al. 2016, Diversity and taxonomy of Chaetomium and chaetomium-like fungi from indoor environments. Stud Mycol 84:145–224",
   "doi": "10.1016/j.simyco.2016.11.005"
  },
  "crous2021": {
   "cite": "Crous et al. 2021, Fusarium: more than a node or a foot-shaped basal cell. Stud Mycol 98:100116",
   "doi": "10.1016/j.simyco.2021.100116"
  },
  "sandoval2016": {
   "cite": "Sandoval-Denis et al. 2016, Redefining Microascus, Scopulariopsis and allied genera. Persoonia 36:1–36",
   "doi": "10.3767/003158516X688027"
  },
  "zalar2008": {
   "cite": "Zalar et al. 2008, Redefinition of Aureobasidium pullulans and its varieties. Stud Mycol 61:21–38",
   "doi": "10.3114/sim.2008.61.02"
  },
  "wang2015": {
   "cite": "Wang et al. 2015, Phylogenetic classification of yeasts and related taxa within Pucciniomycotina. Stud Mycol 81:149–189",
   "doi": "10.1016/j.simyco.2015.12.002"
  },
  "zalar2005": {
   "cite": "Zalar et al. 2005, Taxonomy and phylogeny of the xerophilic genus Wallemia. Antonie van Leeuwenhoek 87:311–328",
   "doi": "10.1007/s10482-004-6783-x"
  },
  "books": {
   "cite": "Samson et al., Food and Indoor Fungi (Westerdijk); Pitt & Hocking, Fungi and Food Spoilage",
   "doi": null
  }
 },
 "genusVern": {
  "Penicillium": {
   "gbifKey": 7635114,
   "dan": [
    "Penselskimmel"
   ],
   "swe": [
    "penselmögel",
    "grönmögel"
   ],
   "nob": [
    "penselmuggsopper"
   ]
  },
  "Aspergillus": {
   "gbifKey": 8884233,
   "dan": [
    "Vandkandeskimmel"
   ],
   "swe": [
    "borstmögel",
    "borstmögelsläktet"
   ]
  }
 }
};
