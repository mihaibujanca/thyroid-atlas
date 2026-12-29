# Thyroid Atlas

An interactive course about normal thyroid physiology. It starts with a puzzle. If cells already regulate their own energy use, why do they need a signal from a gland in the neck?

**Chapter 01 is ready to read.** Chapters 02–10 have previews. A separate, working Hashimoto’s simulation is available for the eventual final chapter.

## Open the course

**[Read the course online](https://mihaibujanca.github.io/thyroid-atlas/)** · [Explore the Hashimoto’s simulation](https://mihaibujanca.github.io/thyroid-atlas/Thyroid%20Atlas.html)

### Offline use

[Download the repository as a ZIP](https://github.com/mihaibujanca/thyroid-atlas/archive/refs/heads/main.zip), extract it, and open **`index.html`** in a browser. Keep **`Thyroid Atlas.html`** beside it so the link in Chapter 10 works. Both pages run offline without installation. External readings need an internet connection.

![Chapter 01 with the thyroid illustration, course outline and opening question](docs/chapter-01.jpg)

## What you can explore today

### Chapter 01 · Why do we need a thyroid?

One climb up a flight of stairs connects the cell, the circulation and the endocrine system.

1. **Local control.** Change the heart rate and see how ATP use and production can both rise while ATP concentration stays steady.
2. **Coordination.** Change the heart’s output and the share of blood reaching the legs. Try each adjustment alone, then combine them to see what happens to other organs.
3. **Work and capacity.** Compare a nerve signal that speeds up the heart with the longer-term influence of T3 on the proteins that help it relax between beats.
4. **Tissue responses.** Follow the same hormone into heart and leg muscle. Optional explanations extend the comparison to the liver and developing brain.
5. **Check your reasoning.** Explain how thyroid hormone can matter throughout the climb even if its circulating level barely changes. Three practice questions give feedback and link back to the relevant sections.

The course also includes a system map, a searchable glossary, reading controls, and references linked from the explanations.

### Hashimoto’s simulation

Open `Thyroid Atlas.html` directly or choose **Chapter 10 → Open saved simulation**. The simulation has its own six-part tour, five biological scales and a sandbox. Its timeline lets you compare an edited case with the original, follow TSH, free T4, free T3 and anti-TPO, trace symptom pathways, and practice interpreting five cases.

The five-year course is fictional. Its equations and assumptions are documented under **Model & sources**. The model has not been clinically validated and cannot predict an individual’s symptoms or medication needs.

## What still needs to be built

Each preview contains a guiding question and learning goals. The following work would turn those outlines into full lessons.

| Chapter | Lesson to develop |
| --- | --- |
| **02 · Hormonal signaling** | Follow T3 from receptor binding through gene regulation and protein turnover. Return to the heart’s calcium pump from Chapter 01 to explain the delay. |
| **03 · T3 and T4** | Compare the molecules and let learners trace local activation and inactivation in different tissues. |
| **04 · Production** | Follow iodide into a follicle, explain thyroglobulin and thyroid peroxidase, then show storage and release. |
| **05 · Distribution** | Connect free and protein-bound hormone, cellular transport, conversion and clearance. |
| **06 · Regulation** | Build the hypothalamus–pituitary–thyroid feedback loop and let learners predict delayed responses to a change in supply. |
| **07 · Organ function** | Trace effects on cardiac output, heat production, muscle, digestion and cognition from cells to organs. |
| **08 · Blood tests** | Explain what TSH, free T4, free T3 and antibody tests measure, what they miss and how to interpret them together. |
| **09 · Dysfunction** | Work backward from a lab pattern to possible changes in gland output, central regulation or release of stored hormone. |
| **10 · Hashimoto’s** | Connect immune injury, thyroid reserve, compensation and replacement therapy. Integrate the existing simulation as a capstone with guided predictions. |

**Next up is Chapter 02.** Chapter 01 leaves one step unexplained. How can T3 binding to a receptor change the number of calcium pumps a cell makes? That question gives the next lesson a concrete reason to introduce molecular signaling.

## Developing the course

The two HTML pages at the repository root are generated and checked in so readers can open them immediately. GitHub Pages publishes the root of `main`. Edit the sources, rebuild, and include the updated pages in the same commit.

| Location | Contents |
| --- | --- |
| [src/course](src/course) | Chapter text and layout in `index.html`, interactions in `main.js`, navigation, previews, glossary and references in `nav.js` |
| [src/simulation](src/simulation) | The capstone, including its mathematical model, scenes, controls, explanations and lab views |
| [art](art) | Optional generators for the illustrations. The finished WebP assets are already in the source folders. |
| [tests](tests) | Browser checks for navigation, exercises, the simulation, mobile controls and responsive layout |

Build both pages with Python 3 and its standard library.

```sh
python3 build.py
```

To run the browser checks, install Node.js 20 or newer and Google Chrome, then run these commands from the repository root.

```sh
npm ci
npm test
```

Only run `bash art/render.sh` after changing the illustration generators. It recreates the source images and requires the test dependencies, Chrome, a C++17 compiler and ImageMagick 7. Rebuild the HTML afterward.

### Writing new lessons

Start with a question the previous lesson leaves open. Show what each cell or organ can sense, what information it lacks, and how the signal reaches it. Use an interaction when changing a variable helps the reader distinguish two explanations. Give each visual distinction a meaning and keep optional detail tied to the question at hand.
