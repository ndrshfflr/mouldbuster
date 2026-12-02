# Mouldbuster

Microscopy-assisted identification of indoor moulds. Sort the culture with four quick questions, fill in what you see under the microscope in the tabs, and Mouldbuster ranks the matching species and genera.

Planned address: https://me.alkemisten.dk/mouldbuster/

## How it works

- **Sorting step.** Growth form, septation, pigmentation and whether spores form decide which tabs appear. A *Mucor* never sees the conidiophore tab; a yeast never sees spore formation.
- **Tabs.** Colony, Growth & substrate, Spore formation, Conidiophore, Conidia, Sporangia, Fruiting bodies and Yeast cells.
- **"Not looked for" never counts against a match.** Each answer is weighted; spore formation, conidiophore type and spore size count more than colony colour.
- **Best next question.** When two candidates are close, the page names the one feature that separates them.
- **Fallbacks.** Below about 40% it suggests *Genus* sp., Sterile mycelium, Yeast or Unidentified ascomycete/basidiomycete instead of a name.

Not a diagnostic tool: it narrows candidates and never rules out a health-relevant species.

## Files

- `index.html`: the page.
- `data/mouldbuster-data.js`: the questions (`features`), the taxa with their feature values (`taxa`) and the references (`sources`). ColonyCatcher's planned "Go deeper" step will read the same file.

## Adding a taxon

Add an entry to `taxa` with `id`, `genus`, `rank` (`species` or `genus`), `epithet` for species, `f` (feature values; a list means "any of these", a missing key means unknown) and `sources` (keys in `sources`). Feature values must be option values from `features`. Ranges (`cLen`, `cWid`) are `[min, max]` in µm.
