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
     "orange",
     "Orange to red"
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
     "denticles",
     "Budding from small teeth or a zigzag axis"
    ],
    [
     "aleurio",
     "Single thick-walled spores cut off at hyphal tips"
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
     "tree",
     "Tree-like, phialides in whorls"
    ],
    [
     "clusters",
     "Swollen tips with grape-like spore clusters"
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
     "synnema",
     "Bundled into stalks (synnemata)"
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
    ],
    [
     "arthro",
     "True hyphae breaking into segments, no budding"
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
      "page": "https://mushroomobserver.org/obs/609282",
      "part": "front"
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
      "page": "https://www.inaturalist.org/observations/131474030",
      "part": "front"
     }
    ],
    "micro": [
     {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/459982091/original.jpeg",
      "label": "Penicillus — conidiophore with metulae & phialides",
      "license": "CC BY 4.0",
      "credit": "Bohan Jia, iNaturalist",
      "page": "https://api.gbif.org/v1/occurrence/5176978455",
      "part": "conidiophore"
     },
     {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/459982109/original.jpeg",
      "label": "Same series, second angle",
      "license": "CC BY 4.0",
      "credit": "Bohan Jia, iNaturalist",
      "page": "https://api.gbif.org/v1/occurrence/5176978455",
      "part": "conidiophore"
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
      "page": "https://www.inaturalist.org/observations/143853527",
      "part": "front"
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
   "id": "pen-corylophilum",
   "genus": "Penicillium",
   "epithet": "corylophilum",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "penicillate",
    "seriation": "none",
    "vesicleShape": "none",
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none",
    "colColour": [
     "grey-green",
     "green"
    ],
    "colReverse": [
     "dark",
     "pale"
    ],
    "texture": "velvety",
    "growth": "moderate",
    "substrate": [
     "wallpaper",
     "gypsum",
     "wood"
    ],
    "branching": [
     "mono",
     "bi",
     "irregular"
    ],
    "stipeWall": "smooth",
    "cShape": [
     "globose",
     "subglobose"
    ],
    "cWall": "smooth",
    "cLen": [
     2.5,
     3.5
    ],
    "cWid": [
     2.5,
     3.5
    ]
   },
   "sources": [
    "visagie2014",
    "books"
   ],
   "note": "Dull grey-green colonies, the reverse often turning dark green to black. Smooth stipes with an irregular, often one-sided brush and divergent metulae; small, round, smooth conidia. One of the most common Penicillia on damp building materials.",
   "descriptor": "common indoor Penicillium"
  },
  {
   "id": "pen-digitatum",
   "genus": "Penicillium",
   "epithet": "digitatum",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "penicillate",
    "seriation": "none",
    "vesicleShape": "none",
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none",
    "colColour": [
     "yellow-green",
     "yellow-brown"
    ],
    "colReverse": "pale",
    "texture": "powdery",
    "growth": [
     "moderate",
     "fast"
    ],
    "substrate": [
     "food"
    ],
    "branching": [
     "ter",
     "irregular"
    ],
    "stipeWall": "smooth",
    "cShape": [
     "ellipsoidal",
     "cylindrical"
    ],
    "cWall": "smooth",
    "cLen": [
     3.5,
     8
    ],
    "cWid": [
     2.5,
     5
    ]
   },
   "sources": [
    "visagie2014",
    "books"
   ],
   "note": "Olive to yellow-green, powdery colonies. Irregular brushes with few, long phialides; large ellipsoidal to cylindrical smooth conidia, the largest in the genus. The green mould of citrus fruit."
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
      "page": "https://api.gbif.org/v1/occurrence/4875148875",
      "part": "front"
     }
    ],
    "micro": [
     {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/472125821/original.jpeg",
      "label": "Conidiophore, metulae & phialides (observer field notes)",
      "license": "CC BY-NC 4.0",
      "credit": "Tyson Ehlers, iNaturalist",
      "page": "https://api.gbif.org/v1/occurrence/5761054461",
      "part": "conidiophore"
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
   "id": "pen-glabrum",
   "genus": "Penicillium",
   "epithet": "glabrum",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "penicillate",
    "seriation": "none",
    "vesicleShape": "none",
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none",
    "colColour": [
     "blue-green",
     "green"
    ],
    "colReverse": [
     "yellow",
     "pale"
    ],
    "texture": "velvety",
    "growth": "fast",
    "branching": "mono",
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
     3,
     3.5
    ],
    "cWid": [
     3,
     3.5
    ]
   },
   "sources": [
    "visagie2014",
    "books"
   ],
   "note": "Fast, blue-green velvety colonies with a pale to yellow-orange reverse. Monoverticillate: phialides in one cluster on a slightly swollen, smooth stipe tip; round conidia in long chains."
  },
  {
   "id": "pen-italicum",
   "genus": "Penicillium",
   "epithet": "italicum",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "penicillate",
    "seriation": "none",
    "vesicleShape": "none",
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none",
    "colColour": [
     "blue-green",
     "grey-green"
    ],
    "colReverse": [
     "yellow",
     "red-brown"
    ],
    "texture": [
     "powdery",
     "granular"
    ],
    "growth": "moderate",
    "substrate": [
     "food"
    ],
    "branching": "ter",
    "stipeWall": "smooth",
    "cShape": [
     "ellipsoidal",
     "cylindrical"
    ],
    "cWall": "smooth",
    "cLen": [
     3,
     5
    ],
    "cWid": [
     2.2,
     3.5
    ]
   },
   "sources": [
    "visagie2014",
    "books"
   ],
   "note": "Grey-blue-green, granular colonies with a yellow-brown reverse. Terverticillate brushes; ellipsoidal to cylindrical smooth conidia. The blue mould of citrus fruit."
  },
  {
   "id": "pen-olsonii",
   "genus": "Penicillium",
   "epithet": "olsonii",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "penicillate",
    "seriation": "none",
    "vesicleShape": "none",
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none",
    "colColour": [
     "blue-green",
     "grey-green"
    ],
    "colReverse": [
     "pale",
     "yellow"
    ],
    "texture": "velvety",
    "growth": "moderate",
    "branching": "ter",
    "stipeWall": "smooth",
    "cShape": "ellipsoidal",
    "cWall": "smooth",
    "cLen": [
     3,
     4
    ],
    "cWid": [
     2,
     3
    ]
   },
   "sources": [
    "visagie2014",
    "books"
   ],
   "note": "Blue-green velvety colonies. Very many metulae pressed together on each stipe, giving a dense, many-branched brush; small ellipsoidal smooth conidia."
  },
  {
   "id": "pen-palitans",
   "genus": "Penicillium",
   "epithet": "palitans",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "penicillate",
    "seriation": "none",
    "vesicleShape": "none",
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none",
    "colColour": [
     "grey-green",
     "green"
    ],
    "colReverse": [
     "yellow",
     "pale"
    ],
    "texture": "velvety",
    "growth": [
     "slow",
     "moderate"
    ],
    "substrate": [
     "food"
    ],
    "branching": "ter",
    "stipeWall": "rough",
    "cShape": [
     "globose",
     "subglobose"
    ],
    "cWall": "smooth",
    "cLen": [
     3,
     4
    ],
    "cWid": [
     3,
     4
    ]
   },
   "sources": [
    "visagie2014",
    "books"
   ],
   "note": "Dark grey-green velvety colonies. Terverticillate brushes on rough stipes; round smooth conidia. Found on cheese and other refrigerated food."
  },
  {
   "id": "pen-polonicum",
   "genus": "Penicillium",
   "epithet": "polonicum",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "penicillate",
    "seriation": "none",
    "vesicleShape": "none",
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none",
    "colColour": [
     "blue-green",
     "grey-green"
    ],
    "colReverse": [
     "yellow",
     "pale"
    ],
    "texture": [
     "granular",
     "powdery"
    ],
    "growth": "moderate",
    "substrate": [
     "food"
    ],
    "branching": "ter",
    "stipeWall": "rough",
    "cShape": [
     "globose",
     "subglobose",
     "ellipsoidal"
    ],
    "cWall": "smooth",
    "cLen": [
     3,
     4
    ],
    "cWid": [
     2.5,
     3.5
    ]
   },
   "sources": [
    "visagie2014",
    "books"
   ],
   "note": "Blue-green, granular colonies with a yellow reverse. Terverticillate brushes on rough stipes; round to slightly ellipsoidal smooth conidia. Common on stored cereals and also found indoors."
  },
  {
   "id": "pen-roqueforti",
   "genus": "Penicillium",
   "epithet": "roqueforti",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "penicillate",
    "seriation": "none",
    "vesicleShape": "none",
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none",
    "colColour": [
     "green",
     "grey-green"
    ],
    "colReverse": "dark",
    "texture": "velvety",
    "growth": "fast",
    "substrate": [
     "food"
    ],
    "branching": [
     "ter",
     "irregular"
    ],
    "stipeWall": "rough",
    "cShape": "globose",
    "cWall": "smooth",
    "cLen": [
     4,
     6
    ],
    "cWid": [
     4,
     6
    ]
   },
   "sources": [
    "visagie2014",
    "books"
   ],
   "note": "Fast, dull dark-green velvety colonies with a dark green to black reverse. Rough, warty stipes with irregular brushes; large round smooth conidia. Blue cheese mould; tolerates low oxygen and preservatives."
  },
  {
   "id": "pen-solitum",
   "genus": "Penicillium",
   "epithet": "solitum",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "penicillate",
    "seriation": "none",
    "vesicleShape": "none",
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none",
    "colColour": [
     "blue-green",
     "grey-green"
    ],
    "colReverse": [
     "yellow",
     "pale"
    ],
    "texture": [
     "granular",
     "velvety"
    ],
    "growth": "moderate",
    "substrate": [
     "food"
    ],
    "branching": "ter",
    "stipeWall": "rough",
    "cShape": [
     "globose",
     "subglobose"
    ],
    "cWall": "smooth",
    "cLen": [
     3,
     4.5
    ],
    "cWid": [
     3,
     4
    ]
   },
   "sources": [
    "visagie2014",
    "books"
   ],
   "note": "Blue-green, slightly granular colonies with a yellow-brown reverse. Terverticillate brushes on rough stipes; round smooth conidia. Found on cheese, meat products and fruit."
  },
  {
   "id": "asp-candidus",
   "genus": "Aspergillus",
   "epithet": "candidus",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "vesicle",
    "branching": "none",
    "cSepta": "none",
    "cArr": "dry-chains",
    "colColour": [
     "white",
     "cream"
    ],
    "colReverse": [
     "pale",
     "yellow"
    ],
    "texture": "powdery",
    "growth": [
     "slow",
     "moderate"
    ],
    "xero": "yes",
    "substrate": [
     "food",
     "hvac"
    ],
    "seriation": [
     "bi",
     "uni"
    ],
    "vesicleShape": "globose",
    "stipeWall": "smooth",
    "cShape": [
     "globose",
     "subglobose"
    ],
    "cWall": "smooth",
    "cLen": [
     2.5,
     4
    ],
    "cWid": [
     2.5,
     4
    ],
    "fbType": "none",
    "extras": [
     "sclerotia"
    ]
   },
   "sources": [
    "samson2014",
    "books"
   ],
   "note": "White to cream colonies that stay white. Mostly biseriate heads on round vesicles, with smaller uniseriate heads too; round smooth white conidia. Grows on dry media; found in stored grain and house dust."
  },
  {
   "id": "asp-clavatus",
   "genus": "Aspergillus",
   "epithet": "clavatus",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "vesicle",
    "branching": "none",
    "cSepta": "none",
    "cArr": "dry-chains",
    "colColour": [
     "blue-green",
     "grey-green"
    ],
    "colReverse": "pale",
    "texture": "velvety",
    "growth": "fast",
    "seriation": "uni",
    "vesicleShape": "flask",
    "stipeWall": "smooth",
    "cShape": "ellipsoidal",
    "cWall": "smooth",
    "cLen": [
     3,
     4.5
    ],
    "cWid": [
     2.5,
     3.5
    ],
    "fbType": "none"
   },
   "sources": [
    "samson2014",
    "books"
   ],
   "note": "Fast, blue-green colonies with tall stalks visible by eye. Very long smooth stipes ending in a large club-shaped vesicle covered with phialides; ellipsoidal smooth conidia.",
   "health": "Can produce patulin; inhaled spores cause malt worker's lung (allergic alveolitis).",
   "sev": "toxic",
   "aliases": [
    "Neosartorya clavata"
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
      "page": "https://phil.cdc.gov/Details.aspx?pid=21720",
      "part": "front"
     },
     {
      "url": "https://phil.cdc.gov/PHIL_Images/19546/19546_lores.jpg",
      "label": "Culture, Sabouraud dextrose agar (SDA)",
      "license": "Public domain",
      "credit": "CDC/Dr. Hardin",
      "page": "https://phil.cdc.gov/details.aspx?pid=19546",
      "part": "front"
     }
    ],
    "micro": [
     {
      "url": "https://phil.cdc.gov/PHIL_Images/4299/4299_lores.jpg",
      "label": "Coarsely roughened conidiophore with metulae & phialides",
      "license": "Public domain",
      "credit": "CDC/Dr. Libero Ajello",
      "page": "https://phil.cdc.gov/Details.aspx?pid=4299",
      "part": "conidiophore"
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
      "page": "https://www.inaturalist.org/observations/284916826",
      "part": "front"
     }
    ],
    "micro": [
     {
      "url": "https://phil.cdc.gov/PHIL_Images/25204/25204_lores.jpg",
      "label": "Conidiophore & conidial head, pure culture",
      "license": "Public domain",
      "credit": "CDC/Dr. Libero Ajello",
      "page": "https://phil.cdc.gov/Details.aspx?pid=25204",
      "part": "conidiophore"
     },
     {
      "url": "https://phil.cdc.gov/PHIL_Images/300/300_lores.jpg",
      "label": "Conidiophore with phialides, scattered conidia",
      "license": "Public domain",
      "credit": "CDC",
      "page": "https://phil.cdc.gov/Details.aspx?pid=300",
      "part": "conidiophore"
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
   ],
   "old": [
    "Neosartorya fumigata"
   ],
   "aliases": [
    "Aspergillus fumigatus s.l."
   ],
   "oldSrc": "samson2014"
  },
  {
   "id": "asp-glaucus",
   "genus": "Aspergillus",
   "epithet": "glaucus",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "vesicle",
    "branching": "none",
    "cSepta": "none",
    "cArr": "dry-chains",
    "colColour": [
     "green",
     "yellow-green",
     "grey-green"
    ],
    "colReverse": [
     "yellow",
     "red-brown"
    ],
    "texture": [
     "floccose",
     "granular"
    ],
    "growth": "slow",
    "xero": "yes",
    "substrate": [
     "food",
     "hvac",
     "wallpaper"
    ],
    "seriation": "uni",
    "vesicleShape": [
     "globose",
     "flask"
    ],
    "stipeWall": "smooth",
    "cShape": [
     "ellipsoidal",
     "subglobose"
    ],
    "cWall": [
     "spiny",
     "finely-rough"
    ],
    "cLen": [
     5,
     8
    ],
    "cWid": [
     4,
     6
    ],
    "fbType": "cleisto"
   },
   "sources": [
    "samson2014",
    "books",
    "hubka2013"
   ],
   "note": "Grows best on dry media. Green conidial heads mixed with bright yellow closed ascomata (the Eurotium state). Uniseriate heads; large, rough, barrel-shaped conidia.",
   "old": [
    "Eurotium herbariorum"
   ],
   "aliases": [
    "Eurotium sp."
   ],
   "oldSrc": "hubka2013"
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
      "page": "https://phil.cdc.gov/Details.aspx?pid=23019",
      "part": "front"
     }
    ],
    "micro": [
     {
      "url": "https://phil.cdc.gov/PHIL_Images/3964/3964_lores.jpg",
      "label": "Conidiophore & conidial head",
      "license": "Public domain",
      "credit": "CDC/Dr. Lucille K. Georg",
      "page": "https://phil.cdc.gov/Details.aspx?pid=3964",
      "part": "conidiophore"
     },
     {
      "url": "https://phil.cdc.gov/PHIL_Images/23077/23077_lores.jpg",
      "label": "Conidiophore, vesicle, metulae & phialides (100×)",
      "license": "Public domain",
      "credit": "CDC/Dr. Hilliard F. Hardin",
      "page": "https://phil.cdc.gov/Details.aspx?pid=23077",
      "part": "conidiophore"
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
   "id": "asp-ochraceus",
   "genus": "Aspergillus",
   "epithet": "ochraceus",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "vesicle",
    "branching": "none",
    "cSepta": "none",
    "cArr": "dry-chains",
    "colColour": "yellow-brown",
    "colReverse": [
     "yellow",
     "pale"
    ],
    "texture": [
     "powdery",
     "granular"
    ],
    "growth": "moderate",
    "seriation": "bi",
    "vesicleShape": "globose",
    "stipeWall": "rough",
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
    "fbType": "none",
    "extras": [
     "sclerotia"
    ]
   },
   "sources": [
    "samson2014",
    "books"
   ],
   "note": "Ochre to golden-yellow powdery colonies, sometimes with pink to purple sclerotia. Rough, yellowish stipes with biseriate heads on round vesicles; small round conidia. Very close to A. westerdijkiae; separating the two needs DNA.",
   "health": "Can produce ochratoxin A.",
   "sev": "toxic"
  },
  {
   "id": "asp-penicillioides",
   "genus": "Aspergillus",
   "epithet": "penicillioides",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "vesicle",
    "branching": "none",
    "cSepta": "none",
    "cArr": "dry-chains",
    "colColour": [
     "grey-green",
     "green"
    ],
    "colReverse": "pale",
    "texture": "velvety",
    "growth": "slow",
    "xero": "yes",
    "substrate": [
     "hvac",
     "food"
    ],
    "seriation": "uni",
    "vesicleShape": [
     "small",
     "flask"
    ],
    "stipeWall": "smooth",
    "cShape": [
     "ellipsoidal",
     "subglobose"
    ],
    "cWall": [
     "spiny",
     "finely-rough"
    ],
    "cLen": [
     3,
     5
    ],
    "cWid": [
     2.5,
     4
    ],
    "fbType": "none"
   },
   "sources": [
    "samson2014",
    "books"
   ],
   "note": "Needs dry media (it hardly grows on ordinary agar). Small, dull green colonies. Small, uniseriate, Penicillium-like heads on narrow vesicles; rough conidia. Very common in house dust."
  },
  {
   "id": "asp-sydowii",
   "genus": "Aspergillus",
   "epithet": "sydowii",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "vesicle",
    "branching": "none",
    "cSepta": "none",
    "cArr": "dry-chains",
    "colColour": [
     "blue-green",
     "green"
    ],
    "colReverse": [
     "red-brown",
     "pale"
    ],
    "texture": "velvety",
    "growth": [
     "slow",
     "moderate"
    ],
    "substrate": [
     "wallpaper",
     "gypsum",
     "hvac"
    ],
    "seriation": "bi",
    "vesicleShape": [
     "small",
     "globose"
    ],
    "stipeWall": "smooth",
    "cShape": "globose",
    "cWall": "spiny",
    "cLen": [
     2.5,
     4
    ],
    "cWid": [
     2.5,
     4
    ],
    "fbType": "none",
    "extras": [
     "hulle"
    ]
   },
   "sources": [
    "samson2014",
    "books"
   ],
   "note": "Turquoise to blue-green colonies, often with a red-brown reverse. Biseriate heads on small vesicles, plus small Penicillium-like heads; round spiny conidia. Common on damp building materials."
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
      "page": "https://api.gbif.org/v1/occurrence/1135796667",
      "part": "front"
     }
    ],
    "micro": [
     {
      "url": "https://phil.cdc.gov/PHIL_Images/19407/19407_lores.jpg",
      "label": "Conidial head — biseriate metulae & phialides (475×)",
      "license": "Public domain",
      "credit": "CDC/Dr. Lucille K. Georg",
      "page": "https://phil.cdc.gov/Details.aspx?pid=19407",
      "part": "conidiophore"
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
   ],
   "aliases": [
    "Emericella versicolor"
   ]
  },
  {
   "id": "asp-westerdijkiae",
   "genus": "Aspergillus",
   "epithet": "westerdijkiae",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "vesicle",
    "branching": "none",
    "cSepta": "none",
    "cArr": "dry-chains",
    "colColour": "yellow-brown",
    "colReverse": [
     "yellow",
     "pale"
    ],
    "texture": [
     "powdery",
     "granular"
    ],
    "growth": "moderate",
    "seriation": "bi",
    "vesicleShape": "globose",
    "stipeWall": "rough",
    "cShape": [
     "globose",
     "subglobose",
     "ellipsoidal"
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
     2,
     3
    ],
    "fbType": "none",
    "extras": [
     "sclerotia"
    ]
   },
   "sources": [
    "samson2014",
    "books"
   ],
   "note": "Ochre-yellow colonies like A. ochraceus. Rough stipes, biseriate heads on round vesicles, small smooth conidia. Told apart from A. ochraceus mainly by DNA (and by not growing at 37 °C).",
   "health": "A major producer of ochratoxin A in the A. ochraceus group.",
   "sev": "toxic"
  },
  {
   "id": "alt-alternata",
   "genus": "Alternaria",
   "epithet": "alternata",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "dark",
    "colColour": [
     "olive-black",
     "grey-green"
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
     20,
     63
    ],
    "cWid": [
     9,
     18
    ],
    "cSepta": "muriform",
    "cArr": "dry-chains"
   },
   "sources": [
    "woudenberg2013"
   ],
   "note": "Fast, olive-black woolly colonies. Brown, club-shaped conidia with cross and lengthwise walls and a short beak, in long branched chains."
  },
  {
   "id": "alt-chartarum",
   "genus": "Alternaria",
   "epithet": "chartarum",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "dark",
    "colColour": [
     "olive-black",
     "black"
    ],
    "colReverse": "dark",
    "texture": "velvety",
    "growth": [
     "slow",
     "moderate"
    ],
    "substrate": [
     "wallpaper",
     "gypsum",
     "paper"
    ],
    "sporeForm": "pores",
    "cpType": "simple",
    "fbType": "none",
    "cShape": [
     "ellipsoidal",
     "club"
    ],
    "cWall": [
     "smooth",
     "warted"
    ],
    "cLen": [
     10,
     30
    ],
    "cWid": [
     6,
     12
    ],
    "cSepta": "muriform",
    "cArr": "dry-chains"
   },
   "sources": [
    "woudenberg2013"
   ],
   "note": "Dark, velvety colonies on wet wallpaper and gypsum board. Small brown conidia with cross and lengthwise walls and no beak, in chains. Placed in Alternaria section Pseudoulocladium.",
   "old": [
    "Ulocladium chartarum"
   ],
   "oldSrc": "woudenberg2013"
  },
  {
   "id": "api-sphaerosperma",
   "genus": "Apiospora",
   "epithet": "sphaerosperma",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "dark",
    "colColour": [
     "white",
     "brown"
    ],
    "texture": "floccose",
    "growth": "fast",
    "substrate": [
     "wood",
     "paper"
    ],
    "sporeForm": "single",
    "cpType": "simple",
    "cShape": [
     "globose",
     "subglobose"
    ],
    "cWall": "smooth",
    "cLen": [
     5,
     9
    ],
    "cWid": [
     4,
     8
    ],
    "cSepta": "none",
    "cArr": "single",
    "fbType": "none"
   },
   "sources": [
    "pintos2021"
   ],
   "note": "White, cottony colonies with black spots. Round, dark brown, lens-shaped conidia on short conidiophores. Formerly Arthrinium sphaerospermum.",
   "old": [
    "Arthrinium sphaerospermum"
   ],
   "oldSrc": "pintos2021"
  },
  {
   "id": "aur-pullulans",
   "genus": "Aureobasidium",
   "epithet": "pullulans",
   "rank": "species",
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
     7.5,
     16
    ],
    "cWid": [
     3.5,
     7
    ]
   },
   "sources": [
    "zalar2008"
   ],
   "note": "Smooth, moist, cream to pink colonies that turn black in patches. Pale hyphae bud off ellipsoidal conidia directly from their sides; some hyphae turn dark and thick-walled. Common on wet window frames and paint."
  },
  {
   "id": "cha-globosum",
   "genus": "Chaetomium",
   "epithet": "globosum",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": [
     "pale",
     "dark"
    ],
    "colColour": [
     "grey-green",
     "olive-black"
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
     8,
     11
    ],
    "cWid": [
     7,
     9
    ],
    "cSepta": "none",
    "cArr": "single"
   },
   "sources": [
    "wang2016"
   ],
   "note": "Fast, grey-green colonies with dark, round fruiting bodies covered in long wavy hairs. Lemon-shaped brown ascospores ooze out in dark masses. Breaks down cellulose in gypsum board paper.",
   "health": "Produces chaetoglobosins.",
   "sev": "toxic"
  },
  {
   "id": "cla-cladosporioides",
   "genus": "Cladosporium",
   "epithet": "cladosporioides",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "dark",
    "colColour": [
     "olive-black",
     "grey-green"
    ],
    "colReverse": "dark",
    "texture": "velvety",
    "growth": "moderate",
    "sporeForm": "chains-scars",
    "cpType": "branched-chains",
    "fbType": "none",
    "cShape": [
     "ellipsoidal",
     "lemon"
    ],
    "cWall": "smooth",
    "cLen": [
     3,
     7
    ],
    "cWid": [
     2,
     3.5
    ],
    "cSepta": "none",
    "cArr": "dry-chains"
   },
   "sources": [
    "bensch2012"
   ],
   "note": "Olive-green velvety colonies. Long branched chains of small, smooth, lemon-shaped conidia; longer cylindrical ramoconidia where the chains branch. A species complex (s.l.).",
   "aliases": [
    "C. cladosporioides s.l.",
    "Cl. cladosporioides/herbarum"
   ]
  },
  {
   "id": "cla-herbarum",
   "genus": "Cladosporium",
   "epithet": "herbarum",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "dark",
    "colColour": [
     "olive-black",
     "grey-green"
    ],
    "colReverse": "dark",
    "texture": "velvety",
    "growth": "moderate",
    "sporeForm": "chains-scars",
    "cpType": "branched-chains",
    "fbType": "none",
    "cShape": [
     "ellipsoidal",
     "cylindrical"
    ],
    "cWall": "warted",
    "cLen": [
     5,
     15
    ],
    "cWid": [
     3.5,
     7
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
   "note": "Olive-green to grey colonies. Conidiophores with knot-like swellings where conidia arise; warty conidia, larger than in C. cladosporioides, some with a cross wall. A species complex (s.l.).",
   "aliases": [
    "C. herbarum s.l.",
    "Cl. cladosporioides/herbarum"
   ]
  },
  {
   "id": "cla-sphaerospermum",
   "genus": "Cladosporium",
   "epithet": "sphaerospermum",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "dark",
    "colColour": [
     "olive-black",
     "grey-green"
    ],
    "colReverse": "dark",
    "texture": "velvety",
    "growth": [
     "slow",
     "moderate"
    ],
    "xero": "yes",
    "sporeForm": "chains-scars",
    "cpType": "branched-chains",
    "fbType": "none",
    "cShape": [
     "globose",
     "subglobose"
    ],
    "cWall": "finely-rough",
    "cLen": [
     3,
     4.5
    ],
    "cWid": [
     2.5,
     4
    ],
    "cSepta": "none",
    "cArr": "dry-chains"
   },
   "sources": [
    "bensch2012"
   ],
   "note": "Olive-grey, velvety colonies; tolerates dry and salty conditions. Chains of small, almost round, finely rough conidia. Common indoors. A species complex (s.l.).",
   "aliases": [
    "C. sphaerospermum s.l."
   ]
  },
  {
   "id": "cun-echinulata",
   "genus": "Cunninghamella",
   "epithet": "echinulata",
   "rank": "species",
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
   "note": "Fast, white to grey cottony colonies. Branched sporangiophores ending in round vesicles covered with one-spored, spiny sporangiola."
  },
  {
   "id": "muc-plumbeus",
   "genus": "Mucor",
   "epithet": "plumbeus",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "coeno",
    "pig": "pale",
    "colColour": [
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
   "note": "Fast, lead-grey cottony colonies. Dark grey sporangia; the columella often has small spines on top; round, finely spiny spores. Common indoors and on food."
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
    "books",
    "samson2009"
   ],
   "note": "Fast, yellow-brown to olive-buff colonies. Irregularly branched conidiophores with cylindrical phialides tapering into long, bent necks; chains of ellipsoidal conidia. Grows at 37 °C and above. Heat-resistant ascospores in the sexual state.",
   "epithet": "variotii",
   "old": [
    "Byssochlamys spectabilis"
   ],
   "oldSrc": "samson2009"
  },
  {
   "id": "pur-lilacinum",
   "genus": "Purpureocillium",
   "epithet": "lilacinum",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": "pink",
    "texture": [
     "powdery",
     "floccose"
    ],
    "growth": "moderate",
    "t37": [
     "yes",
     "no"
    ],
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "penicillate",
    "branching": "irregular",
    "seriation": "none",
    "vesicleShape": "none",
    "cShape": "ellipsoidal",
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
     3
    ],
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none"
   },
   "sources": [
    "luangsaard2011"
   ],
   "note": "Lilac to vinaceous powdery colonies. Rough conidiophores with whorls of phialides that have a swollen base and thin neck; long dry chains of small ellipsoidal conidia.",
   "health": "An opportunistic pathogen in people with weakened immunity and in eye infections.",
   "sev": "caution",
   "old": [
    "Paecilomyces lilacinus"
   ],
   "oldSrc": "luangsaard2011"
  },
  {
   "id": "rhi-stolonifer",
   "genus": "Rhizopus",
   "epithet": "stolonifer",
   "rank": "species",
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
    "t37": "no",
    "sacType": "sporangium",
    "apophysis": "none",
    "rhizoids": "nodal"
   },
   "sources": [
    "walther2013"
   ],
   "note": "Very fast, coarse grey-brown colonies that fill the plate and lid. Tall sporangiophores from runners, with root-like rhizoids just below; black sporangia; striate spores. Does not grow at 37 °C."
  },
  {
   "id": "rho-mucilaginosa",
   "genus": "Rhodotorula",
   "epithet": "mucilaginosa",
   "rank": "species",
   "f": {
    "form": "yeast",
    "pig": "pale",
    "colColour": "pink",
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
   "note": "Smooth, shiny, coral-pink to salmon colonies. Budding yeast cells, no true hyphae. The most common pink yeast in wet rooms."
  },
  {
   "id": "sar-strictum",
   "genus": "Sarocladium",
   "epithet": "strictum",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "pink",
     "white"
    ],
    "texture": "moist",
    "growth": "slow",
    "sporeForm": "phialides",
    "phialShape": "awl",
    "cpType": "solitary",
    "branching": "none",
    "seriation": "none",
    "vesicleShape": "none",
    "cShape": [
     "cylindrical",
     "ellipsoidal"
    ],
    "cWall": "smooth",
    "cLen": [
     3,
     6
    ],
    "cWid": [
     1,
     2
    ],
    "cSepta": "none",
    "cArr": "slimy-heads",
    "fbType": "none"
   },
   "sources": [
    "summerbell2011"
   ],
   "note": "Slow, moist, pale pink to salmon colonies. Long, thin, awl-shaped phialides straight on the hyphae; cylindrical conidia gather in slimy heads. Formerly Acremonium strictum.",
   "old": [
    "Acremonium strictum"
   ],
   "oldSrc": "summerbell2011"
  },
  {
   "id": "sta-chartarum",
   "genus": "Stachybotrys",
   "epithet": "chartarum",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "dark",
    "colColour": [
     "black",
     "olive-black"
    ],
    "texture": [
     "powdery",
     "moist"
    ],
    "growth": "moderate",
    "substrate": [
     "wallpaper",
     "gypsum",
     "paper"
    ],
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "simple",
    "cShape": "ellipsoidal",
    "cWall": "warted",
    "cLen": [
     8,
     11
    ],
    "cWid": [
     4,
     6
    ],
    "cSepta": "none",
    "cArr": "slimy-heads",
    "fbType": "none"
   },
   "sources": [
    "lombard2016",
    "books"
   ],
   "note": "Black colonies on wet cellulose. Dark upright conidiophores end in a whorl of club-shaped phialides; dark, warty, ellipsoidal conidia in slimy heads.",
   "health": "Some strains produce macrocyclic trichothecenes (satratoxins); a key indicator of long-term water damage.",
   "sev": "toxic"
  },
  {
   "id": "tri-viride",
   "genus": "Trichoderma",
   "epithet": "viride",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "green",
     "white"
    ],
    "texture": "floccose",
    "growth": "fast",
    "substrate": [
     "wood",
     "paper"
    ],
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "tree",
    "cShape": "globose",
    "cWall": "warted",
    "cLen": [
     3.5,
     4.8
    ],
    "cWid": [
     3.5,
     4.5
    ],
    "cSepta": "none",
    "cArr": "slimy-heads",
    "fbType": "none"
   },
   "sources": [
    "cai2021"
   ],
   "note": "Very fast, dark green tufted colonies, often with a coconut smell. Tree-like conidiophores with whorls of phialides; round, warty green conidia. Most Trichoderma species have smooth conidia; DNA is needed to confirm."
  },
  {
   "id": "tri-oryzae",
   "genus": "Tritirachium",
   "epithet": "oryzae",
   "rank": "species",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "white",
     "pink",
     "cream"
    ],
    "texture": "powdery",
    "growth": "slow",
    "sporeForm": "denticles",
    "cpType": "simple",
    "cShape": [
     "globose",
     "ellipsoidal"
    ],
    "cWall": "smooth",
    "cLen": [
     2,
     3.5
    ],
    "cWid": [
     1.5,
     2.5
    ],
    "cSepta": "none",
    "cArr": "single",
    "fbType": "none"
   },
   "sources": [
    "books"
   ],
   "note": "Slow, white to pinkish powdery colonies. Whorls of conidiogenous cells with a zigzag tip carrying tiny round conidia."
  },
  {
   "id": "wal-sebi",
   "genus": "Wallemia",
   "epithet": "sebi",
   "rank": "species",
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
     3.5
    ],
    "cWid": [
     2,
     3.5
    ],
    "cSepta": "none",
    "cArr": "dry-chains"
   },
   "sources": [
    "zalar2005"
   ],
   "note": "Slow, small, brown powdery colonies, best on dry media. Short conidiophores whose tips break into chains of four tiny cube-shaped spores that round off."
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
   "aliases": [
    "Eurotium",
    "Emericella",
    "Neosartorya"
   ]
  },
  {
   "id": "gen-eurotium",
   "genus": "Aspergillus",
   "rank": "section",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "yellow-green",
     "green",
     "grey-green"
    ],
    "texture": [
     "floccose",
     "granular"
    ],
    "growth": [
     "slow",
     "moderate"
    ],
    "xero": "yes",
    "substrate": [
     "food",
     "hvac"
    ],
    "sporeForm": [
     "phialides",
     "fruiting"
    ],
    "phialShape": "flask",
    "cpType": "vesicle",
    "seriation": "uni",
    "vesicleShape": "globose",
    "cShape": [
     "ellipsoidal",
     "subglobose"
    ],
    "cWall": [
     "spiny",
     "finely-rough"
    ],
    "cLen": [
     4,
     7
    ],
    "cWid": [
     3,
     6
    ],
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "cleisto"
   },
   "sources": [
    "samson2014",
    "hubka2013"
   ],
   "note": "The sexual state (formerly the genus Eurotium) of the A. glaucus group. Prefers dry media. Bright yellow closed ascomata among green-grey Aspergillus heads; lens-shaped ascospores with a groove.",
   "epithet": "Aspergillus",
   "old": [
    "Eurotium"
   ],
   "oldSrc": "hubka2013"
  },
  {
   "id": "gen-emericella",
   "genus": "Aspergillus",
   "rank": "section",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "green",
     "yellow-brown",
     "variable"
    ],
    "colReverse": [
     "red-brown",
     "yellow"
    ],
    "texture": [
     "velvety",
     "granular"
    ],
    "growth": "moderate",
    "sporeForm": [
     "phialides",
     "fruiting"
    ],
    "phialShape": "flask",
    "cpType": "vesicle",
    "seriation": "bi",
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
     3,
     4.5
    ],
    "cWid": [
     3,
     4.5
    ],
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "cleisto",
    "extras": [
     "hulle"
    ]
   },
   "sources": [
    "samson2014"
   ],
   "note": "The sexual state (formerly the genus Emericella) of the A. nidulans group. Dark purple-red closed ascomata surrounded by thick-walled Hülle cells; short brown stipes with biseriate heads of green conidia.",
   "epithet": "Nidulantes",
   "old": [
    "Emericella"
   ],
   "oldSrc": "samson2014"
  },
  {
   "id": "gen-neosartorya",
   "genus": "Aspergillus",
   "rank": "section",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "white",
     "grey-green",
     "blue-green"
    ],
    "texture": [
     "floccose",
     "velvety"
    ],
    "growth": "fast",
    "t37": "yes",
    "sporeForm": [
     "phialides",
     "fruiting"
    ],
    "phialShape": "flask",
    "cpType": "vesicle",
    "seriation": "uni",
    "vesicleShape": "flask",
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
     3.5
    ],
    "cWid": [
     2,
     3.5
    ],
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "cleisto"
   },
   "sources": [
    "samson2014"
   ],
   "note": "The sexual state (formerly the genus Neosartorya) of the A. fumigatus group. White to cream closed ascomata with lens-shaped ascospores that have two ridges, among A. fumigatus-like heads. Grows at 37 °C.",
   "epithet": "Fumigati",
   "old": [
    "Neosartorya"
   ],
   "oldSrc": "samson2014"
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
   "label": "Acremonium-like"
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
   "old": [
    "Ulocladium"
   ],
   "aliases": [
    "Embellisia"
   ],
   "oldSrc": "woudenberg2013"
  },
  {
   "id": "gen-apiospora",
   "genus": "Apiospora",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "dark",
    "colColour": [
     "white",
     "brown"
    ],
    "texture": "floccose",
    "growth": "fast",
    "substrate": [
     "wood",
     "paper"
    ],
    "sporeForm": "single",
    "cpType": "simple",
    "cShape": [
     "globose",
     "subglobose"
    ],
    "cWall": "smooth",
    "cLen": [
     5,
     12
    ],
    "cWid": [
     4,
     10
    ],
    "cSepta": "none",
    "cArr": "single",
    "fbType": "none"
   },
   "sources": [
    "pintos2021"
   ],
   "note": "Fast, white cottony colonies that get scattered black dots. Dark brown conidia, round from above and lens-shaped from the side, often with a pale rim, on short conidiophores with a swollen base. Formerly Arthrinium.",
   "old": [
    "Arthrinium"
   ],
   "oldSrc": "pintos2021"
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
   "id": "gen-botrytis",
   "genus": "Botrytis",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": [
     "dark",
     "pale"
    ],
    "colColour": [
     "brown",
     "grey-green",
     "white"
    ],
    "texture": "floccose",
    "growth": "fast",
    "sporeForm": "denticles",
    "cpType": "clusters",
    "cShape": [
     "ellipsoidal",
     "subglobose"
    ],
    "cWall": "smooth",
    "cLen": [
     8,
     14
    ],
    "cWid": [
     6,
     10
    ],
    "cSepta": "none",
    "cArr": "single",
    "fbType": "none",
    "extras": [
     "sclerotia"
    ]
   },
   "sources": [
    "books"
   ],
   "note": "Fast, grey to grey-brown fluffy colonies, often with hard black sclerotia. Tall dark conidiophores branch near the top; the swollen tips carry grape-like clusters of pale conidia on small teeth."
  },
  {
   "id": "gen-cadophora",
   "genus": "Cadophora",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": [
     "pale",
     "dark"
    ],
    "colColour": [
     "white",
     "brown",
     "olive-black"
    ],
    "texture": [
     "velvety",
     "floccose"
    ],
    "growth": [
     "slow",
     "moderate"
    ],
    "substrate": [
     "wood"
    ],
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": [
     "solitary",
     "simple"
    ],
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
     1.5,
     3
    ],
    "cSepta": "none",
    "cArr": "slimy-heads",
    "fbType": "none"
   },
   "sources": [
    "travadon2015"
   ],
   "note": "Whitish to grey-brown colonies, often on wood. Phialides with a distinct funnel-shaped collar at the tip, singly or on short conidiophores; pale conidia gather in slimy heads."
  },
  {
   "id": "gen-calcarisporium",
   "genus": "Calcarisporium",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "white",
     "cream"
    ],
    "texture": "velvety",
    "growth": "slow",
    "sporeForm": "denticles",
    "cpType": "simple",
    "cShape": "ellipsoidal",
    "cWall": "smooth",
    "cLen": [
     3,
     6
    ],
    "cWid": [
     1.5,
     3
    ],
    "cSepta": "none",
    "cArr": "single",
    "fbType": "none"
   },
   "sources": [
    "books"
   ],
   "note": "Slow, white colonies; lives on other fungi. Upright conidiophores with whorls of conidiogenous cells that carry pale conidia on small teeth."
  },
  {
   "id": "gen-doratomyces",
   "genus": "Cephalotrichum",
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
    "texture": "powdery",
    "growth": "moderate",
    "substrate": [
     "paper",
     "wood"
    ],
    "sporeForm": "annellides",
    "cpType": "synnema",
    "cShape": [
     "ellipsoidal",
     "lemon"
    ],
    "cWall": "smooth",
    "cLen": [
     5,
     9
    ],
    "cWid": [
     3,
     5
    ],
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none"
   },
   "sources": [
    "sandoval2016b"
   ],
   "note": "Grey to black colonies with tiny bristle-like stalks. Conidiophores are bundled into dark synnemata with a brush of annellides at the top that carry dry chains of brown conidia. Close to Scopulariopsis.",
   "old": [
    "Doratomyces"
   ],
   "oldSrc": "sandoval2016b"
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
   "id": "gen-chrysosporium",
   "genus": "Chrysosporium",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "white",
     "cream"
    ],
    "texture": [
     "powdery",
     "granular"
    ],
    "growth": [
     "slow",
     "moderate"
    ],
    "xero": [
     "yes",
     "no"
    ],
    "sporeForm": "aleurio",
    "cpType": [
     "solitary",
     "none"
    ],
    "cShape": [
     "club",
     "subglobose",
     "ellipsoidal"
    ],
    "cWall": [
     "smooth",
     "finely-rough"
    ],
    "cLen": [
     4,
     10
    ],
    "cWid": [
     2,
     5
    ],
    "cSepta": "none",
    "cArr": "single",
    "fbType": "none"
   },
   "sources": [
    "books"
   ],
   "note": "White to cream, flat powdery colonies. Single club- to pear-shaped conidia with a broad, flat base sit directly on the hyphae or on short side branches; they are released when the cell below breaks."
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
   "aliases": [
    "C. cladosporioides s.l.",
    "C. herbarum s.l.",
    "C. sphaerospermum s.l."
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
   "id": "gen-curvularia",
   "genus": "Curvularia",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "dark",
    "colColour": [
     "olive-black",
     "brown",
     "black"
    ],
    "colReverse": "dark",
    "texture": [
     "floccose",
     "velvety"
    ],
    "growth": "fast",
    "sporeForm": "pores",
    "cpType": "simple",
    "cShape": "canoe",
    "cWall": "smooth",
    "cLen": [
     18,
     35
    ],
    "cWid": [
     8,
     15
    ],
    "cSepta": "transverse",
    "cArr": "single",
    "fbType": "none"
   },
   "sources": [
    "madrid2014"
   ],
   "note": "Fast, dark brown to black woolly colonies. Knee-bent dark conidiophores; brown conidia with 3 to 4 cross walls, usually curved because one middle cell is larger and darker."
  },
  {
   "id": "gen-epicoccum",
   "genus": "Epicoccum",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "dark",
    "colColour": [
     "yellow-brown",
     "orange",
     "brown"
    ],
    "colReverse": [
     "orange-red",
     "red-brown"
    ],
    "texture": "floccose",
    "growth": "fast",
    "sporeForm": "single",
    "cpType": "cushion",
    "cShape": [
     "globose",
     "subglobose"
    ],
    "cWall": "warted",
    "cLen": [
     15,
     25
    ],
    "cWid": [
     15,
     25
    ],
    "cSepta": "muriform",
    "cArr": "single",
    "fbType": "none"
   },
   "sources": [
    "chen2015"
   ],
   "note": "Fast, yellow, orange or red-brown colonies, often with a red-brown reverse and black dots. Dark cushions of short conidiophores carry large round, warted conidia divided by cross and lengthwise walls."
  },
  {
   "id": "gen-exophiala",
   "genus": "Exophiala",
   "rank": "genus",
   "f": {
    "form": [
     "yeast",
     "fil"
    ],
    "sept": "sept",
    "pig": "dark",
    "colColour": [
     "black",
     "olive-black"
    ],
    "colReverse": "dark",
    "texture": [
     "moist",
     "velvety"
    ],
    "growth": "slow",
    "yColour": "black",
    "yCells": [
     "budding",
     "hyphae"
    ],
    "sporeForm": "annellides",
    "cpType": "solitary",
    "cShape": "ellipsoidal",
    "cWall": "smooth",
    "cLen": [
     2,
     5
    ],
    "cWid": [
     1,
     3
    ],
    "cSepta": "none",
    "cArr": "slimy-heads",
    "fbType": "none"
   },
   "sources": [
    "teixeira2017"
   ],
   "note": "Slow black yeast: moist, black colonies that later turn velvety. Budding cells plus brown hyphae with flask-shaped annellides that release small conidia in slimy balls. Common in wet places such as dishwashers and drains."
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
   "id": "gen-geotrichum",
   "genus": "Geotrichum",
   "rank": "genus",
   "f": {
    "form": [
     "yeast",
     "fil"
    ],
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "white",
     "cream"
    ],
    "texture": [
     "moist",
     "powdery"
    ],
    "growth": "fast",
    "yColour": "cream",
    "yCells": "arthro",
    "sporeForm": "arthro",
    "cpType": "none",
    "cShape": "cylindrical",
    "cWall": "smooth",
    "cLen": [
     5,
     12
    ],
    "cWid": [
     2,
     5
    ],
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none"
   },
   "sources": [
    "smith2000"
   ],
   "note": "Flat, white, buttery to powdery colonies with a sour, yeasty smell. Hyphae break up into rectangular arthroconidia; no budding cells or conidiophores."
  },
  {
   "id": "gen-absidia",
   "genus": "Lichtheimia",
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
    "walther2013",
    "alastruey2010"
   ],
   "note": "Cottony grey colonies. Small pear-shaped sporangia sitting on a funnel-shaped swelling (apophysis); rhizoids form between, not below, the sporangiophores. L. corymbifera grows at 37 °C.",
   "old": [
    "Absidia corymbifera"
   ],
   "oldSrc": "alastruey2010"
  },
  {
   "id": "gen-monascus",
   "genus": "Monascus",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "orange",
     "pink",
     "brown"
    ],
    "colReverse": [
     "orange-red",
     "red-brown"
    ],
    "texture": "floccose",
    "growth": "moderate",
    "substrate": [
     "food"
    ],
    "sporeForm": [
     "aleurio",
     "fruiting"
    ],
    "cpType": [
     "solitary",
     "none"
    ],
    "cShape": [
     "club",
     "subglobose"
    ],
    "cWall": "smooth",
    "cLen": [
     6,
     12
    ],
    "cWid": [
     6,
     10
    ],
    "cSepta": "none",
    "cArr": [
     "single",
     "dry-chains"
    ],
    "fbType": "cleisto",
    "extras": []
   },
   "sources": [
    "houbraken2020"
   ],
   "note": "Orange, red or purple-red colonies with a red reverse. Round closed ascomata on short stalks, plus pear-shaped conidia singly or in short chains at the hyphal tips."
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
   "id": "gen-chrysonilia",
   "genus": "Neurospora",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": "orange",
    "texture": "powdery",
    "growth": "fast",
    "substrate": [
     "wood",
     "food"
    ],
    "sporeForm": "arthro",
    "cpType": "branched-chains",
    "cShape": [
     "ellipsoidal",
     "subglobose",
     "cylindrical"
    ],
    "cWall": "smooth",
    "cLen": [
     6,
     15
    ],
    "cWid": [
     5,
     12
    ],
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none"
   },
   "sources": [
    "books",
    "francuz2010"
   ],
   "note": "Very fast, loose orange to salmon colonies that can fill a plate in two days and climb the lid. Branched chains of barrel-shaped conidia that break apart. This asexual state was called Chrysonilia; it can overrun other colonies.",
   "old": [
    "Chrysonilia sitophila"
   ],
   "oldSrc": "francuz2010"
  },
  {
   "id": "gen-oidiodendron",
   "genus": "Oidiodendron",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "dark",
    "colColour": [
     "grey-green",
     "olive-black",
     "brown"
    ],
    "texture": "velvety",
    "growth": "slow",
    "substrate": [
     "wood",
     "paper",
     "gypsum"
    ],
    "sporeForm": "arthro",
    "cpType": "branched-chains",
    "cShape": [
     "cylindrical",
     "subglobose",
     "ellipsoidal"
    ],
    "cWall": [
     "smooth",
     "finely-rough",
     "warted"
    ],
    "cLen": [
     2,
     5
    ],
    "cWid": [
     1.5,
     3
    ],
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none"
   },
   "sources": [
    "books"
   ],
   "note": "Slow, grey-green to dark velvety colonies. Upright dark conidiophores branch at the top into hyphae that break into chains of small arthroconidia."
  },
  {
   "id": "gen-paecilomyces",
   "genus": "Paecilomyces",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "yellow-brown",
     "cream"
    ],
    "texture": "powdery",
    "growth": "fast",
    "t37": "yes",
    "sporeForm": "phialides",
    "phialShape": "long-neck",
    "cpType": "penicillate",
    "branching": "irregular",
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
     1.5,
     4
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
    "houbraken2020"
   ],
   "note": "Fast, olive-buff to yellow-brown powdery colonies that tolerate heat. Loose, irregular brushes of phialides with long, bent necks and long dry chains of ellipsoidal conidia. The sexual state (naked asci) was called Byssochlamys.",
   "old": [
    "Byssochlamys"
   ],
   "oldSrc": "houbraken2020"
  },
  {
   "id": "gen-engyodontium",
   "genus": "Parengyodontium",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": "white",
    "texture": [
     "velvety",
     "powdery"
    ],
    "growth": "slow",
    "sporeForm": "denticles",
    "cpType": "simple",
    "cShape": [
     "subglobose",
     "ellipsoidal"
    ],
    "cWall": "smooth",
    "cLen": [
     2,
     3.5
    ],
    "cWid": [
     1.5,
     2.5
    ],
    "cSepta": "none",
    "cArr": "single",
    "fbType": "none"
   },
   "sources": [
    "books",
    "tsang2016"
   ],
   "note": "Slow, white velvety colonies. Thin conidiogenous cells that grow on in a zigzag, each bend carrying one tiny pale conidium. The indoor species is P. album.",
   "old": [
    "Engyodontium album"
   ],
   "oldSrc": "tsang2016"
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
   "label": "Phoma-like"
  },
  {
   "id": "gen-pleurostomophora",
   "genus": "Pleurostomophora",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": [
     "pale",
     "dark"
    ],
    "colColour": [
     "cream",
     "brown"
    ],
    "texture": [
     "moist",
     "velvety"
    ],
    "growth": "slow",
    "substrate": [
     "wood"
    ],
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "solitary",
    "cShape": [
     "ellipsoidal",
     "cylindrical"
    ],
    "cWall": "smooth",
    "cLen": [
     2,
     5
    ],
    "cWid": [
     1,
     2
    ],
    "cSepta": "none",
    "cArr": "slimy-heads",
    "fbType": "none"
   },
   "sources": [
    "books"
   ],
   "note": "Slow, cream to brownish colonies. Short phialides with a small collar sit singly on the hyphae; tiny pale conidia gather in slimy heads."
  },
  {
   "id": "gen-purpureocillium",
   "genus": "Purpureocillium",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": "pink",
    "texture": [
     "powdery",
     "floccose"
    ],
    "growth": "moderate",
    "t37": [
     "yes",
     "no"
    ],
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "penicillate",
    "branching": "irregular",
    "cShape": "ellipsoidal",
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
     3
    ],
    "cSepta": "none",
    "cArr": "dry-chains",
    "fbType": "none"
   },
   "sources": [
    "luangsaard2011"
   ],
   "note": "Lilac to vinaceous powdery colonies. Rough conidiophores with whorls of phialides that have a swollen base and thin neck; long dry chains of small ellipsoidal conidia. Formerly Paecilomyces lilacinus."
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
   "aliases": [
    "Gær (yeast)"
   ]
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
   "note": "Powdery, buff to brown colonies. Annellides (ringed, lengthening tips) give chains of fairly large, often rough conidia with a flattened base. Dark relatives belong to Microascus."
  },
  {
   "id": "gen-sporothrix",
   "genus": "Sporothrix",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": [
     "pale",
     "dark"
    ],
    "colColour": [
     "white",
     "cream",
     "brown"
    ],
    "texture": [
     "moist",
     "velvety"
    ],
    "growth": "moderate",
    "sporeForm": "denticles",
    "cpType": "simple",
    "cShape": "ellipsoidal",
    "cWall": "smooth",
    "cLen": [
     2,
     6
    ],
    "cWid": [
     1,
     3
    ],
    "cSepta": "none",
    "cArr": "single",
    "fbType": "none"
   },
   "sources": [
    "debeer2016"
   ],
   "note": "Moist, white to cream colonies that can darken. Thin conidiophores end in a small swelling with tiny teeth carrying a rosette of pale, drop-shaped conidia; more conidia sit along the hyphae."
  },
  {
   "id": "gen-stachybotrys",
   "genus": "Stachybotrys",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "dark",
    "colColour": [
     "black",
     "olive-black"
    ],
    "texture": [
     "powdery",
     "moist"
    ],
    "growth": "moderate",
    "substrate": [
     "wallpaper",
     "gypsum",
     "paper"
    ],
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "simple",
    "cShape": "ellipsoidal",
    "cWall": [
     "warted",
     "smooth"
    ],
    "cLen": [
     8,
     12
    ],
    "cWid": [
     4,
     6
    ],
    "cSepta": "none",
    "cArr": "slimy-heads",
    "fbType": "none"
   },
   "sources": [
    "lombard2016"
   ],
   "note": "Black, often slimy colonies on wet cellulose (gypsum board paper, wallpaper). Dark upright conidiophores end in a whorl of club-shaped phialides; large dark, often rough conidia in slimy heads. A key water-damage indicator."
  },
  {
   "id": "gen-staphylotrichum",
   "genus": "Staphylotrichum",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "dark",
    "colColour": [
     "brown",
     "olive-black"
    ],
    "texture": "floccose",
    "growth": "moderate",
    "substrate": [
     "paper",
     "gypsum"
    ],
    "sporeForm": "aleurio",
    "cpType": "simple",
    "cShape": "globose",
    "cWall": "smooth",
    "cLen": [
     8,
     14
    ],
    "cWid": [
     8,
     14
    ],
    "cSepta": "none",
    "cArr": "single",
    "fbType": "none"
   },
   "sources": [
    "books"
   ],
   "note": "Brown, woolly colonies. Upright dark conidiophores that fork near the top, each tip carrying one large round brown conidium. Related to Chaetomium."
  },
  {
   "id": "gen-stemphylium",
   "genus": "Stemphylium",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "dark",
    "colColour": [
     "olive-black",
     "brown"
    ],
    "colReverse": "dark",
    "texture": "floccose",
    "growth": "fast",
    "sporeForm": "pores",
    "cpType": "simple",
    "cShape": [
     "ellipsoidal",
     "subglobose"
    ],
    "cWall": [
     "warted",
     "finely-rough"
    ],
    "cLen": [
     20,
     40
    ],
    "cWid": [
     12,
     25
    ],
    "cSepta": "muriform",
    "cArr": "single",
    "fbType": "none"
   },
   "sources": [
    "woudenberg2017"
   ],
   "note": "Fast, olive-brown to black woolly colonies. Each conidiophore has a swollen tip and grows on through it; single, oblong, brown conidia with cross and lengthwise walls, pinched at the middle cross wall. Unlike Alternaria, no beak and no chains."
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
   "old": [
    "Penicillium subgen. Biverticillium"
   ],
   "oldSrc": "houbraken2020"
  },
  {
   "id": "gen-trichoderma",
   "genus": "Trichoderma",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "green",
     "yellow-green",
     "white"
    ],
    "texture": "floccose",
    "growth": "fast",
    "substrate": [
     "wood",
     "paper"
    ],
    "sporeForm": "phialides",
    "phialShape": "flask",
    "cpType": "tree",
    "cShape": [
     "globose",
     "subglobose",
     "ellipsoidal"
    ],
    "cWall": [
     "smooth",
     "finely-rough"
    ],
    "cLen": [
     2.5,
     5
    ],
    "cWid": [
     2,
     4
    ],
    "cSepta": "none",
    "cArr": "slimy-heads",
    "fbType": "none",
    "extras": [
     "chlamydo"
    ]
   },
   "sources": [
    "cai2021"
   ],
   "note": "Very fast, white colonies that turn green in tufts or rings. Tree-like conidiophores with bottle-shaped phialides in whorls; green conidia gather in small wet heads at the tips."
  },
  {
   "id": "gen-trichothecium",
   "genus": "Trichothecium",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": "pink",
    "texture": "powdery",
    "growth": [
     "moderate",
     "fast"
    ],
    "sporeForm": "single",
    "cpType": "simple",
    "cShape": [
     "ellipsoidal",
     "club"
    ],
    "cWall": "smooth",
    "cLen": [
     12,
     23
    ],
    "cWid": [
     7,
     10
    ],
    "cSepta": "transverse",
    "cArr": "dry-chains",
    "fbType": "none"
   },
   "sources": [
    "summerbell2011"
   ],
   "note": "Flat, powdery pink colonies. Simple upright conidiophores carry pear-shaped, two-celled conidia in a zigzag chain that grows back towards the base."
  },
  {
   "id": "gen-tritirachium",
   "genus": "Tritirachium",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "white",
     "cream",
     "pink"
    ],
    "texture": "powdery",
    "growth": "slow",
    "sporeForm": "denticles",
    "cpType": "simple",
    "cShape": [
     "globose",
     "ellipsoidal"
    ],
    "cWall": "smooth",
    "cLen": [
     2,
     3.5
    ],
    "cWid": [
     1.5,
     2.5
    ],
    "cSepta": "none",
    "cArr": "single",
    "fbType": "none"
   },
   "sources": [
    "books"
   ],
   "note": "Slow, white to pinkish powdery colonies. Whorls of tapering conidiogenous cells that grow on in a zigzag, carrying tiny pale conidia on each bend."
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
   "id": "gen-xeromyces",
   "genus": "Xeromyces",
   "rank": "genus",
   "f": {
    "form": "fil",
    "sept": "sept",
    "pig": "pale",
    "colColour": [
     "white",
     "cream"
    ],
    "texture": "granular",
    "growth": "slow",
    "xero": "yes",
    "substrate": [
     "food"
    ],
    "sporeForm": [
     "aleurio",
     "fruiting"
    ],
    "cpType": [
     "solitary",
     "none"
    ],
    "cShape": [
     "ellipsoidal",
     "club"
    ],
    "cWall": "smooth",
    "cLen": [
     5,
     10
    ],
    "cWid": [
     3,
     6
    ],
    "cSepta": "none",
    "cArr": "single",
    "fbType": "cleisto"
   },
   "sources": [
    "houbraken2020"
   ],
   "note": "Grows only on very dry media (high sugar or salt, e.g. DG18 or MY50G), slowly, as small white colonies. Small closed ascomata with two-spored asci, plus single conidia at the hyphal tips."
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
  },
  "pintos2021": {
   "cite": "Pintos & Alvarado 2021, Phylogenetic delimitation of Apiospora and Arthrinium. Fungal Syst Evol 7:197–221",
   "doi": "10.3114/fuse.2021.07.10"
  },
  "woudenberg2017": {
   "cite": "Woudenberg et al. 2017, Stemphylium revisited. Stud Mycol 87:77–103",
   "doi": "10.1016/j.simyco.2017.06.001"
  },
  "lombard2016": {
   "cite": "Lombard et al. 2016, Generic hyper-diversity in Stachybotriaceae. Persoonia 36:156–246",
   "doi": "10.3767/003158516X691582"
  },
  "teixeira2017": {
   "cite": "Teixeira et al. 2017, Exploring the genomic diversity of black yeasts and relatives (Chaetothyriales). Stud Mycol 86:1–28",
   "doi": "10.1016/j.simyco.2017.01.001"
  },
  "debeer2016": {
   "cite": "de Beer et al. 2016, The divorce of Sporothrix and Ophiostoma. Stud Mycol 83:165–191",
   "doi": "10.1016/j.simyco.2016.07.001"
  },
  "madrid2014": {
   "cite": "Madrid et al. 2014, Novel Curvularia species from clinical specimens. Persoonia 33:48–60",
   "doi": "10.3767/003158514X683538"
  },
  "luangsaard2011": {
   "cite": "Luangsa-ard et al. 2011, Purpureocillium, a new genus for the medically important Paecilomyces lilacinus. FEMS Microbiol Lett 321:141–149",
   "doi": "10.1111/j.1574-6968.2011.02322.x"
  },
  "travadon2015": {
   "cite": "Travadon et al. 2015, Cadophora species associated with wood-decay of grapevine in North America. Fungal Biol 119:53–66",
   "doi": "10.1016/j.funbio.2014.11.002"
  },
  "smith2000": {
   "cite": "Smith et al. 2000, Re-examination of some species of the genus Geotrichum. Antonie van Leeuwenhoek 77:71–81",
   "doi": "10.1023/a:1002030518989"
  },
  "cai2021": {
   "cite": "Cai & Druzhinina 2021, In honor of John Bissett: authoritative guidelines on molecular identification of Trichoderma. Fungal Divers 107:1–69",
   "doi": "10.1007/s13225-020-00464-4"
  },
  "hubka2013": {
   "cite": "Hubka et al. 2013, Taxonomic revision of Eurotium and transfer of species to Aspergillus. Mycologia 105:912–937",
   "doi": "10.3852/12-151"
  },
  "tsang2016": {
   "cite": "Tsang et al. 2016, Cutaneous hyalohyphomycosis due to Parengyodontium album gen. et comb. nov. Med Mycol 54:699–713",
   "doi": "10.1093/mmy/myw025"
  },
  "samson2009": {
   "cite": "Samson et al. 2009, Polyphasic taxonomy of the heat resistant ascomycete genus Byssochlamys and its Paecilomyces anamorphs. Persoonia 22:14–27",
   "doi": "10.3767/003158509X418925"
  },
  "sandoval2016b": {
   "cite": "Sandoval-Denis et al. 2016, Phylogeny and taxonomic revision of Microascaceae with emphasis on synnematous fungi. Stud Mycol 83:193–233",
   "doi": "10.1016/j.simyco.2016.07.002"
  },
  "alastruey2010": {
   "cite": "Alastruey-Izquierdo et al. 2010, Species recognition and clinical relevance of the zygomycetous genus Lichtheimia (syn. Absidia pro parte, Mycocladus). J Clin Microbiol 48:2154–2170",
   "doi": "10.1128/JCM.01744-09"
  },
  "francuz2010": {
   "cite": "Francuz et al. 2010, Occupational asthma induced by Chrysonilia sitophila in a worker exposed to coffee grounds. Clin Vaccine Immunol 17:1645–1646",
   "doi": "10.1128/CVI.00134-10"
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
