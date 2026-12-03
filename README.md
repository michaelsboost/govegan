# GO VEGAN

**Every second counts. You have a choice. They don't.**

Go Vegan is a free, open-source educational call to action about animal
use, the lives affected by it, and the choices people can make when
animal use is unnecessary.

![About Go Vegan](https://raw.githubusercontent.com/michaelsboost/govegan/main/imgs/promo.png)

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://michaelsboost.com/govegan/)
[![Version](https://img.shields.io/badge/version-3.0.0-ff2b75)](https://github.com/michaelsboost/govegan)
[![MIT License](https://img.shields.io/github/license/michaelsboost/govegan)](LICENSE)
[![GitHub Stars](https://img.shields.io/github/stars/michaelsboost/govegan)](https://github.com/michaelsboost/govegan/stargazers)
[![GitHub Issues](https://img.shields.io/github/issues/michaelsboost/govegan)](https://github.com/michaelsboost/govegan/issues)

---

## 🐾 About Go Vegan

Go Vegan is designed to connect information with action. The project
asks a simple question:

> **If you don't need to use animals, why do it at all?**

The app brings together information about animals, animal use,
nutrition, environmental impact, common arguments about
veganism, educational films, outside resources, and practical next
steps.

The goal is not to hide the consequences of animal use behind products,
industries, or familiar habits. Go Vegan makes those connections
visible, provides sources where factual claims can be checked, and gives
people places to continue learning and take action.

No account is required. The project is free, open source, client-side,
and designed for desktop and mobile use.

---

## What's New in 3.0.0 — From awareness to action

- Rebuilt the homepage around choice, a continuously updated estimated land-animal slaughter counter, documentary films, ethical reflection and action.
- Editorial typography, responsive desktop and mobile layouts, and distinct pathways for becoming vegan or advocating for animals.
- Clickable Is It Vegan scanner preview (not an embedded app); removed the redundant standalone ingredient library and checker.
- Preserved educational animal-specific ingredient references, recipes, evidence, nutrition and advocacy resources.
- Updated release metadata, source formatting, PWA cache identifier and kodeWeave export.

## ✨ Features

| Explore | What you'll find |
| --- | --- |
| Animals Library | Animal behavior, sentience, human uses, documented practices, alternatives and sources. |
| Impact | Live estimated slaughter counter, environmental comparisons and interactive dietary-footprint estimates. |
| Evidence Library | Searchable, source-linked answers to common claims and questions about veganism. |
| Ethics & learning | Ethical reflection, normalization of harm and practical guides. |
| Nutrition & health | Essential nutrients, Meat & Health research and professional nutrition support resources. |
| Films & resources | Documentary sliders, educational films, research downloads and outreach materials. |
| Advocacy | A source-linked advocacy calendar, outreach resources and practical ways to take action. |
| Vegan athletes | Searchable profiles and achievements across different sports. |
| Everyday tools | Recipe resources, transition support and a clickable [Is It Vegan?](https://michaelsboost.com/isitvegan/) scanner preview. |

Go Vegan is responsive, searchable and installable as a Progressive Web App (PWA). It supports direct navigation, reduced-motion preferences and sharing where available. No account or application backend is required.

---

## 📖 Sourcing & Accuracy

Go Vegan aims to distinguish sourced factual claims from ethical
arguments, general guidance, and estimates.

Preferred evidence includes peer-reviewed research, government and
intergovernmental datasets, universities, veterinary resources, official
organizations, certification bodies, and direct manufacturer information
where appropriate.

The project favors visible limitations over false certainty. Estimates
should identify their scope and assumptions, and claims should be
corrected when stronger evidence becomes available.

Because datasets are released on different schedules, the newest
calendar year is not always the newest authoritative year available. The
Impact section therefore uses the latest supported data available from
its cited source rather than inventing or extrapolating newer figures as
established fact.

Corrections and stronger sources are welcome.

---

## 🛠️ Technology

Go Vegan is a browser-based static application built with:

-   HTML5
-   JavaScript
-   Alpine.js
-   Tailwind CSS
-   custom CSS
-   PostCSS / Autoprefixer / cssnano
-   Rollup / Terser
-   Progressive Web App APIs

The application does not require an account or application backend.

### 📁 Project Structure

Key release files include:

-   `src/source.html` --- application markup
-   `src/bundle.css` --- source CSS entry used by the build
-   `src/style.css` --- core application styling
-   `src/home.css` --- homepage-specific styling
-   `src/antiuse.css` --- additional editorial/call-to-action styling
-   `src/script.js` --- application behavior and structured content data
-   `dist/bundle.css` --- compiled production CSS
-   `dist/script.js` --- compiled production JavaScript
-   `index.html` --- deployable application page
-   `test.html` --- local/testing page
-   `manifest.json` --- PWA metadata
-   `sw.js` --- service worker
-   `govegan-kodeWeave.json` --- self-contained kodeWeave project

---

## 🧪 kodeWeave Project

The repository includes `govegan-kodeWeave.json` for opening and sharing
Go Vegan in kodeWeave.

The project follows kodeWeave's CodePen-style editor model: application
HTML is stored in the HTML editor, CSS in the CSS editor, and JavaScript
in the JavaScript editor. Assets that cannot reliably load from relative
project paths can be embedded directly so the shared preview remains
portable across desktop and mobile testing.

The kodeWeave file is intended as a testing and sharing version of the
same application, not a separate product.

---

## 💻 Run Locally

Clone the repository:

``` bash
git clone https://github.com/michaelsboost/govegan.git
cd govegan
```

Install development dependencies:

``` bash
npm install
```

Build production CSS and JavaScript:

``` bash
npm run build
```

Start the included local server:

``` bash
npm run serve
```

The configured development server runs on port `8081`.

Because Go Vegan is a static client-side application, it can also be
served by another static web server or deployed to static hosting.

---

### Testing and deployment

Run `npm test` for offline release checks. On Android, `bash termux-build.sh` provides the private-storage build workflow.

Before publishing, verify the production build, commit the generated dependency lockfile, and test navigation, films, scanner launch, downloads and PWA updates in desktop and mobile browsers. The supplied release candidate has not completed production minification or full browser regression testing. Full source cleanup and accessibility review remain outstanding. Confirm permission and availability for the remotely referenced Jo-Anne McArthur / We Animals photograph; third-party media is not covered by the MIT software license.

---

## 🌐 Live App

**Go Vegan:** https://michaelsboost.com/govegan/

**Source:** https://github.com/michaelsboost/govegan

---

## 🌱 Companion Projects

- [Is It Vegan?](https://michaelsboost.com/isitvegan/) — ingredient identification and product assessment.
- [Zerra](https://michaelsboost.com/Zerra/) — ecological literacy and responsibility.
- [Urban Forager](https://michaelsboost.com/Urban-Forager/) — wild foods, ethnobotany and responsible foraging.

---

## ⚕️ Disclaimer

Go Vegan is an educational resource, not medical, nutritional, legal,
veterinary, or emergency advice.

Information can become outdated. Product formulations, ingredient
sources, certifications, prices, availability, corporate policies,
external resources, and scientific datasets can change.

Always verify information that matters to a medical condition, allergy,
medication, or other high-stakes personal decision with an appropriate
qualified professional and current primary source.

Never stop or avoid medically necessary treatment solely because an
ingredient may be animal-derived. A doctor or pharmacist can help
determine whether an appropriate alternative exists.

---

## 🤝 Contributing

Contributions that improve accuracy, sourcing, accessibility, usability,
or educational value are welcome.

Useful contributions include stronger primary or peer-reviewed sources,
corrections, animal-profile research, animal-use documentation, Evidence
Library improvements, nutrition references,
accessibility fixes, responsive-layout improvements, translations, and
updated resource links.

Please do not submit invented citations, unsupported certifications,
copied proprietary material, or factual claims presented with more
certainty than the evidence supports.

---

## ❤️ Support

Go Vegan is an independent open-source project. If you want to support
it, you can star or share the repository, contribute corrections or
code, improve its sources, or support continued development.

Donate: https://michaelsboost.com/donate

---

## 📄 License

Go Vegan is open-source software licensed under the MIT License.

See [LICENSE](LICENSE).

---

## 📬 Contact

Michael Schwartz\
https://michaelsboost.com
