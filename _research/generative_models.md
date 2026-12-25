---
layout: page
title: Image, Panorama & 3D Generation
description: Creating and editing images, 360° panoramas, and 3D assets with diffusion and flow models
img: /assets/img/research/area_generative.png
importance: 3
category: current research
related_publications: true
---

We develop generative models that are controllable and that respect the geometry of what they create. Much of this work adapts large pretrained diffusion and flow models to outputs they were not designed for, such as 360° panoramas and 3D assets, without losing what they already do well.

## Panorama generation

**SHERPA** generates 360° panoramas across a wide range of scenes and styles. Fine-tuning on limited panorama data teaches a model spherical geometry but narrows its style, so SHERPA learns geometry and style with two separate adapters {% cite kangSHERPAStyleAwareAdaptation2026 %}. We also study how to complete a full panorama from a single image while preserving the observed region {% cite kangPreserveWhatSeen2026 %}.

## 3D asset generation

**REVIVE 3D** turns flat images, which often produce thin 3D shapes, into assets with convincing volume. It inflates the foreground into a coarse 3D prior and refines it with a pretrained 3D generative model. The same framework supports image-conditioned 3D editing {% cite leeREVIVE3DRefinement2026 %}. [Project page](https://guts4.github.io/REVIVE3D/)

## Sampling and responsible use

**Scaled Momentum Guidance** improves how closely flow models follow a prompt. It needs no additional training and adds no extra computation {% cite baekScaledMomentumGuidance2025 %}. We also work on reviewing generated video for similarity to source material, to support copyright-risk analysis {% cite baekTrainingFreeIdentityCentered2026 %}.

For background, see our overview of [diffusion- and flow-based generation]({{ '/research/field_diffusion/' | relative_url }}).
