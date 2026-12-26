---
layout: page
title: Image, Panorama & 3D Generation
description: Creating and editing images, 360° panoramas, and 3D assets with diffusion and flow models
summary: "Creating and editing visual content with diffusion and flow models. We adapt large pretrained models to outputs they were not designed for, such as 360° panoramas and 3D assets, without losing what they already do well."
img: /assets/img/research/area_generative.jpg
importance: 3
category: current research
related_publications: true
---

We develop generative models that are controllable and that respect the geometry of what they create. Much of this work adapts large pretrained diffusion and flow models to outputs they were not designed for, such as 360° panoramas and 3D assets, without losing what they already do well.

## Panorama generation

**SHERPA** generates 360° panoramas across a wide range of scenes and styles. Fine-tuning on limited panorama data teaches a model spherical geometry but narrows its style, so SHERPA learns geometry and style with two separate adapters {% cite kangSHERPAStyleAwareAdaptation2026 %}.

**Image-to-panorama completion** expands an ordinary photo into a full 360° panorama. We keep a pretrained image-filling model frozen and add small adapters that act only on the parts the photo does not show, so what was seen stays as it was {% cite kangPreserveWhatSeen2026 %}.

## 3D asset generation

**REVIVE 3D** turns flat images, which often produce thin 3D shapes, into assets with convincing volume. It inflates the foreground into a coarse 3D prior and refines it with a pretrained 3D generative model. The same framework supports image-conditioned 3D editing {% cite leeREVIVE3DRefinement2026 %}. [Project page](https://guts4.github.io/REVIVE3D/)

## Guidance for flow models

**Scaled Momentum Guidance** improves how closely flow models follow a prompt. It needs no additional training and adds no extra computation {% cite baekScaledMomentumGuidance2025 %}.

For how we protect and verify generated content, see [Trustworthy Generative AI]({{ '/research/trustworthy_generative_ai/' | relative_url }}). For background, see our overview of [diffusion- and flow-based generation]({{ '/research/field_diffusion/' | relative_url }}).
