---
title: Burr hole and EVD trainer
summary: A skull with landmark markers, a replaceable frontal bone insert and a gel brain over two fluid-filled targets, for practising freehand external ventricular drain placement.
procedure: Burr hole and external ventricular drain (EVD) placement
specialties: [Neurosurgery, Critical care, Emergency medicine]
audience: Neurosurgery residents, and emergency and critical care trainees learning the steps, with an instructor.
printMethod: FDM
status: prototype
order: 5
version: "0.1"
updated: 2026-11-17
authors: [Zach Bromet]
largestPart: { name: Base plate with pedestal, mm: [210, 200, 59] }
printerBed: Every part fits a 256 x 256 x 256 mm printer bed.
cost:
  printed: The reusable skull, cap, base and trays take about 650 g of PLA, roughly $12 to $16.
  perLearner: About $0.45 of plastic per learner (half a bone insert), plus gelatin and a share of a reusable silicone scalp sheet.
  other:
    - { item: "Rubber bands, size #32 (3 in x 1/8 in)", note: Two per setup. Same box as the mandible simulator. }
    - { item: Platinum-cure silicone, Shore 10A, note: About 90 mL per scalp sheet; a sheet lasts several learners. }
    - { item: Unflavoured gelatin, note: About 15 g per brain cap. }
    - { item: "Plastic wrap, food colouring, small water balloons (optional)", note: Dura, ventricle fluid and pressurised targets. }
downloads:
  - { label: Print files (8 STL parts, figures and README), host: github, tag: evd-v0.1, file: oshcsim-evd-trainer-v0.1.zip, size: 2.4 MB }
glb: evd.glb
image: evd.jpg
imageAlt: Rendering of the burr hole and EVD trainer, a skull on a slate base with a pale frontal bone insert and small pegs, on a green cutting mat with a millimetre ruler.
gallery:
  - { src: /images/evd/fig1_assembled.jpg, alt: Labelled rendering of the trainer showing the landmark dots on the face and ears, caption: Raised dots mark the nasion, medial canthi, mid-pupil lines and tragus. }
  - { src: /images/evd/fig2_exploded.jpg, alt: Exploded view of the scalp sheet, bone insert, skull cap, gel brain and ventricle tray, caption: The layers inside the trainer. }
  - { src: /images/evd/fig3_cutaway.jpg, alt: Cut-away through the loaded trainer with a catheter entering a ventricle well, caption: "A catheter on the landmark line reaches the well 45 to 67 mm below the skull surface." }
source: { title: "Skull (3DPX-002548)", url: "https://3d.nih.gov/entries/3DPX-002548", by: nevitdilmen, licence: CC BY 4.0 }
todo:
  - Test-print one set; bench-test balloon mode.
  - Export the assembly and use guides as PDFs and add them to the download.
  - Neurosurgeon review of the use guide.
---

## Intended use

The trainer covers freehand frontal EVD placement from start to finish: marking Kocher's point from surface landmarks, incising the scalp, drilling a burr hole without plunging, opening the dura, passing the catheter on the landmark trajectory and confirming fluid. The skull opens in layers afterwards, so the instructor can see exactly where the hole and the catheter went.

## Setup overview

1. **Print** the reusable lower skull, skull cap, base and brain tray once, and a bone insert for every two learners. The insert has solid skins over a sparse core, so drilling feels hard, soft, then hard.
2. **Cast** a 5 mm silicone scalp sheet and a gelatin brain cap in the printed molds.
3. **Load the targets**: fill the two wells with coloured water, or seat a small water balloon in each for fluid that returns under pressure.
4. **Close the skull** with two #32 rubber bands, press in the bone insert with plastic wrap underneath as dura, and hook the scalp sheet over its four pegs.

The full assembly and use guides will be added to the download.

## Known limitations

This is a first design that has not yet been test-printed. The skull scan contains bone only, so the ventricle targets are not from imaging: they are rounded slots placed where the standard landmark rule leads on this skull, and a well-aimed catheter hits them by construction. A miss stops on the hard tray rather than in brain. The skull stands upright rather than supine, and raised dots stand in for the eyes, nose and ears.
