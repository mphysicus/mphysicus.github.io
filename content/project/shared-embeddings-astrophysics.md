---
title: "SEA: Shared Embeddings for Astrophysics"
date: 2026-09-26
tags: ["deep-learning", "astronomy", "contrastive-representation-learning"]
description: "In progress - learning a common embedding space across galaxy images, text, and spectra using contrastive learning."
---

This is an ongoing project at NCRA-TIFR, supervised by
[Dr. Yogesh Wadadekar](https://www.ncra.tifr.res.in/~yogesh/) in collaboration with
[Saptadip Saha](https://github.com/SciMathist/), focused on learning shared
embeddings across different astronomical data modalities.

Galaxies are studied through many different modalities - images, spectra, and
morphological descriptions - but these are usually analyzed in isolation. Learning a
shared representation across them would make it possible to connect and reason about
the same galaxy's information jointly, and to retrieve or compare galaxies across
modalities.

Traditionally, different modalities have been studied using separate models, making it
difficult to combine information across them. Thus, learning a shared embedding space
would be valuable, and contrastive representation learning offers a way to do so,
aligning different modalities of the same object directly from data.

The goal is to build **`SEA (Shared Embeddings for Astrophysics)`**, a model that learns a
common embedding space across galaxy images, their morphological text descriptions,
and spectral data using `contrastive representation learning`.

{{< figure src="/sea/diagram_1.svg" alt="SEA pipeline: galaxy images, morphological text, and spectra encoded into a shared embedding space" caption="SEA pipeline - images, text, and spectra encoded into a shared embedding space." width="90%">}}

**Status:** in progress - full write-up, code, and model weights to follow once results are public.
