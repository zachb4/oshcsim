---
title: Mandible fracture simulator
summary: A jaw with pre-fractured, replaceable lower segments on an elastic suspension, for practising arch bars, maxillomandibular fixation and intraoral plating.
procedure: Arch bars, maxillomandibular fixation (MMF) and ORIF plating
specialties: [Oral and maxillofacial surgery, Otolaryngology, Plastic surgery]
audience: Residents and students learning mandible fracture repair, with an instructor.
printMethod: FDM, resin optional
status: prototype
order: 4
version: "0.1"
updated: 2026-11-17
authors: [Zach Bromet]
largestPart: { name: Base plate, mm: [200, 140, 20] }
printerBed: Every part fits a 256 x 256 x 256 mm printer bed.
cost:
  printed: The reusable stand and upper jaw take about 450 g of PLA, roughly $8 to $11.
  perLearner: About $2.50 per learner, for one 55 g mandible set and about 30 mL of silicone.
  other:
    - { item: "Rubber bands, size #32 (3 in x 1/8 in)", note: "Three per setup; about $14 for a box of 950." }
    - { item: Platinum-cure silicone, Shore 10A, note: "For the gum layer. A $35 trial kit casts about 28 mandibles." }
    - { item: Stretch membrane and binder clips, note: For the face shroud. A few dollars. }
    - { item: Arch bars, wire, plates and screws, note: Clinical hardware or the printable stand-ins included in the files. }
downloads:
  - { label: Print files (15 STL parts, figures and README), host: github, tag: mandible-fracture-v0.1, file: oshcsim-mandible-fracture-v0.1.zip, size: 4.3 MB }
glb: mandible-fracture.glb
image: mandible-fracture.jpg
imageAlt: Rendering of the mandible fracture simulator, a skull's upper jaw and a three-piece lower jaw mounted on a slate base plate, on a green cutting mat with a millimetre ruler.
gallery:
  - { src: /images/mandible-fracture/fig1_assembled.jpg, alt: Labelled rendering of the assembled simulator with face plate, posts, cranial unit and mandible, caption: The assembled simulator. }
  - { src: /images/mandible-fracture/fig2_start_state.jpg, alt: Labelled close-up of the mandible held by elastics with the two fractures open, caption: "Start state: elastics pull the fragments out of line, so reduction is a real step." }
  - { src: /images/mandible-fracture/fig3_gingiva_mold.jpg, alt: The gingiva mold empty and with the mandible segments seated, caption: The printed mold for casting the silicone gum layer. }
source: { title: "Skull (3DPX-002548)", url: "https://3d.nih.gov/entries/3DPX-002548", by: nevitdilmen, licence: CC BY 4.0 }
todo:
  - Test-print one set and adjust clearances.
  - Export the assembly and use guides as PDFs and add them to the download.
  - Surgeon review of the use guide.
---

## Intended use

The simulator presents a displaced two-site fracture: a right angle fracture and a left parasymphysis fracture. A learner wires arch bars to both dental arches, reduces the fragments into a keyed bite, locks the jaws together with maxillomandibular fixation, then exposes and plates each fracture through the mouth. It accepts real arch bars, wire and 2.0 mm miniplates, and the files include printable stand-ins for programs without clinical hardware.

## Setup overview

1. **Print** the reusable parts once: the cranial unit, base plate, posts and face plate. Print one set of three mandible segments per learner, with thick walls over sparse infill so drilling feels firm, then soft.
2. **Cast the gums** by seating the mandible segments in the printed mold and pouring about 30 mL of Shore 10A silicone.
3. **Mount the mandible** by seating its condyles in the sockets and hooking three doubled #32 rubber bands. Two act as the masseters and one as the muscles under the chin. They pull the fragments out of line.
4. **Fit the face plate** with a stretch membrane and a mouth slit, so the learner works through a restricted opening.

The full assembly and use guides will be added to the download.

## Known limitations

This is a first design that has not yet been test-printed. Fits, elastic tension and drilling feel are calculated, not tested. The bite surfaces are keyed rather than anatomical, the jaw joint is a ball in a socket, and plastic drills differently from bone. The source scan is described by its author as having a mandible deformity, and the jaw is mildly asymmetric.
