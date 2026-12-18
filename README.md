# GANDHA

**An interactive guide to the history and science of Indian perfumery**

Explore the places and ingredients behind Indian fragrances, operate a virtual distillation still, and design an attar blend. GANDHA pairs a digital exhibition with a recommendation engine that turns fragrance preferences into ingredient proportions.

## Try it

| Explore | What to do |
| --- | --- |
| History and manuscripts | Trace the role of fragrances in Indian traditions. |
| Fragrance atlas | Explore locations on an interactive map of India. |
| Distillation | Adjust the virtual still and follow the process through completion. |
| Attar Lab | Start with one of five presets and experiment with a collection of 20 ingredients. |
| Royal Perfumer | Choose your preferences, review the suggested blend, then change one answer and compare the result. |

## How the recommendations work

The [recommendation engine](src/utils/recommendationEngine.js) assigns a fragrance profile and generates a percentage breakdown for the blend. The same inputs produce the same result. Different inputs can lead to the same composition.

In the version 1.0.0 test run, **1,875 combinations produced 1,837 distinct compositions**. Every blend added up to 100%. The tests also checked the ingredient percentages, fragrance profiles, note distributions and repeatability.

| Fragrance profile | Combinations | Share of inputs |
| --- | ---: | ---: |
| Maharaja’s Reserve | 551 | 29.39% |
| Prabhat | 406 | 21.65% |
| Gulistan | 364 | 19.41% |
| Kesar Mahal | 311 | 16.59% |
| Varsha | 204 | 10.88% |
| Sacred Embers | 39 | 2.08% |

The ratio of distinct compositions to inputs was **97.97%**. This measures variety across the tested inputs. Whether people like the recommendations is a separate question that would require user testing.

## Run locally

Install Node.js and npm, then run these commands from the project folder.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Press `Ctrl+C` to stop the server.

### Test and preview

```sh
npm test
npm run build
npm run preview -- --open
```

- `npm test` runs the [recommendation tests](tests/recommendation.test.mjs) and [project checks](tests/checks.mjs), including map projections, 500 blend variants and the still controls.
- `npm run build` prepares the map and experimental results before Vite builds the site in `dist/`.
- `npm run preview -- --open` opens the production build locally. Try the atlas and a complete blend to check the browser experience.
- `npm run results` regenerates the [experimental results](src/data/experimentalResults.json) independently.

## Built with

| Area | Tools |
| --- | --- |
| Interface | React, JavaScript, CSS, Lucide React |
| 3D and animation | Three.js, React Three Fiber, Drei, GSAP |
| Maps and charts | D3 Geo, Recharts |
| Build and test scripts | Vite, Node.js, npm |

## Map data

[India boundaries](https://github.com/datameet/maps/tree/master/Country) by the [DataMeet India community](https://datameet.org/), shared under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). GANDHA’s [map script](scripts/map.mjs) processes the local GeoJSON file into `public/maps/atlas.json` for the interactive atlas.
