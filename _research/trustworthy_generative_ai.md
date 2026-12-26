---
layout: research
title: Trustworthy Generative AI
description: Watermarking, concept erasure, and detection of AI-generated content
summary: "Watermarking, concept erasure, and detection of AI-generated content. We study how to make generative models safer to use and their outputs easier to trace."
img: /assets/img/research/area_trustworthy.jpg
importance: 4
category: current research
related_publications: true
---

Generative models can now produce images and videos that are hard to tell from real ones. We study how to make these models safer to use and their outputs easier to trace, from what a model is allowed to generate to how its results are identified later.

## Research topics

**Watermarking.** Embedding an invisible signal in an image so that its origin can be verified. We are interested in watermarks that carry a readable identifier, which can link an image to a record of where it came from, and that remain readable after common edits.

**AI-generated content (AIGC) detection.** Telling generated images from real ones. New generators appear constantly, so we focus on detectors that keep working on generators, image sources, and resolutions they did not see during training.

**Concept erasure.** Removing specific concepts, such as harmful content, a protected style, or a person's likeness, from a trained generative model while preserving the rest of its abilities. This is an active project in our lab.

**Copyright-risk analysis.** Comparing generated video with source material to support the review of copyright risk {% cite baekTrainingFreeIdentityCentered2026 %}.
