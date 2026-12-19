---
title: "ROPE: Radio Optical Predictive Embeddings"
subtitle: MS thesis project · NCRA-TIFR
summary: MS thesis project on building a deep learning based pipeline for cross matching radio and optical galaxies.
status: active
period: Jun 2026 to Present
order: 1
featured: true
tech:
  - Self-supervised learning
  - JEPA
  - Radio astronomy
  - Deep learning
  - Astronomy
metadata:
  - label: Supervisor
    value: Dr. Yogesh Wadadekar (NCRA-TIFR)
  - label: Collaborator
    value: Omkar Bait (NRAO / CosmicAI)
---

<link rel="stylesheet" href="/figures.css">
<script src="/figures.js" defer data-astro-rerun></script>

This is my MS thesis project at [NCRA-TIFR](https://www.ncra.tifr.res.in/), supervised by
[Dr. Yogesh Wadadekar](https://www.ncra.tifr.res.in/~yogesh/) in collaboration with
[Omkar Bait](https://omkarbait.github.io/) (NRAO / CosmicAI), focused on aligning
optical and radio observations of galaxies in a shared embedding space.

Galaxies emit radiation across a broad range of frequencies, from radio to optical,
and the physical processes behind each differ. As a result, the same galaxy can look
drastically different depending on the observing frequency, which makes cross-matching
sources across bands with traditional positional methods (e.g. nearest-neighbor
matching) difficult.

<div class="figure-row">
<figure>

![Optical image of Cygnus A](../../assets/projects/rope/Cygnus_A_optical.jpg)

<figcaption>Cygnus A in optical light. Credit: NASA/STScI</figcaption>
</figure>

<figure>

![Radio image of Cygnus A](../../assets/projects/rope/cygnus_a_radio.jpg)

<figcaption>Cygnus A in radio light, showing jets and lobes far beyond the visible galaxy. Credit: NRAO/AUI</figcaption>
</figure>
</div>

<figure style="width: 70%; margin-inline: auto;">

![Composite X-ray and radio image of Cygnus A](../../assets/projects/rope/Cygnus_A_composite.jpg)

<figcaption>Composite image of Cygnus A showing X-ray (blue light), optical (yellow hues), and radio data (red light). Credit: X-ray: NASA/CXC/SAO; Optical: NASA/STScI; Radio: NSF/NRAO/AUI/VLA</figcaption>
</figure>

Recent machine learning approaches try to automate this, but usually fall back on
simple catalog measurements like brightness or size rather than the actual visual
shapes, or require large annotated datasets that are impractical to collect at scale.
This motivates a self-supervised, spatially-aware approach that learns directly from
the images themselves.

The goal is to build **`ROPE (Radio Optical Predictive Embeddings)`**, using a self-supervised `JEPA (Joint Embedding Predictive Architecture)` based approach. Once trained, the resulting embeddings could enable cross-band source matching, similarity search, and even surfacing new classes of astronomical sources as outliers in the embedding space.

**Status:** in progress - full write-up, code, and model weights to
follow once results are public.
