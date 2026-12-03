# Mouldbuster

Microscopy-assisted identification of indoor moulds. Sort the culture with four quick questions, fill in what you see under the microscope in the tabs, and Mouldbuster ranks the matching species and genera.

Address: https://me.alkemisten.dk/mouldbuster/ (the old ColonyCatcher page forwards here).

## How it works

- **Sorting step.** Growth form, septation, pigmentation and whether spores form decide which tabs appear. A *Mucor* never sees the conidiophore tab; a yeast never sees spore formation.
- **Tabs.** Colony, Growth & substrate, Spore formation, Conidiophore, Conidia, Sporangia, Fruiting bodies and Yeast cells.
- **"Not looked for" never counts against a match.** Each answer is weighted; spore formation, conidiophore type and spore size count more than colony colour.
- **Best next question.** When two candidates are close, the page names the one feature that separates them.
- **Current names.** Every taxon is listed under its current name. A previous name is shown small after it ("formerly *Eurotium herbariorum*"), and the detail panel cites the paper that renamed it.
- **Fallbacks.** Below about 40% it suggests *Genus* sp., Sterile mycelium, Yeast or Unidentified ascomycete/basidiomycete instead of a name.

Not a diagnostic tool: it narrows candidates and never rules out a health-relevant species.

## Files

- `index.html`: the whole app, with three tabs. **Plate** counts colonies on agar plate photos and suggests a genus for each (the ColonyCatcher models, picked from your own files). **Microscopy** is the key. **Analytics** gathers plates and specimens, with charts, air load (CFU/m³) against published benchmark bands, and diversity and rarefaction. The page is generated: it merges ColonyCatcher's page with `data/mouldbuster-data.js`, which it inlines. Change the data file, then rebuild the page.
- `ort-wasm-simd-threaded.wasm`: ONNX Runtime Web, used by the Plate tab to run the models in the browser. No model weights or plate photos are stored here.
- `data/mouldbuster-data.js`: the questions (`features`), the taxa with their feature values (`taxa`) and the references (`sources`).

## Adding a taxon

Add an entry to `taxa` with `id`, `genus`, `rank` (`species`, `section` or `genus`), `epithet` for species and sections, `f` (feature values; a list means "any of these", a missing key means unknown) and `sources` (keys in `sources`). Feature values must be option values from `features`. Ranges (`cLen`, `cWid`) are `[min, max]` in µm.

Names: use the current name in `genus`/`epithet`. Put real previous names in `old` (the first one is shown in the result list), the paper that made the change in `oldSrc`, and lab spellings that were never real names in `aliases` (used only to match names typed in ColonyCatcher).
