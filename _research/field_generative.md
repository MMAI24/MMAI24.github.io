---
layout: research
title: Multimedia Generation & Editing
description: Computer vision algorithms using generative models
summary: "Text-to-image inpainting that preserves the identity of a product or object, and image analysis with diffusion models."
img: /assets/img/research/area_editing.jpg
importance: 6
category: earlier work
related_publications: false
---

At Microsoft Research Asia, the PI developed diffusion model-based text-to-image inpainting algorithms for [Microsoft Designer](https://designer.microsoft.com/).
The PI also has experience with traditional generative models such as variational autoencoders (VAEs), generative adversarial networks (GANs), and their variants within projects focused on face and human image synthesis.
<div align="center">
    <div class="row">
        <div class="col-sm mt-3 mt-md-0">
            {% include figure.liquid loading="eager" path="assets/img/research/diffusion.png" width=600 alt="A photo of a dog that gradually turns into noise" class="img-fluid" %}
        </div>
    </div>
    <div class="caption">
        Diffusion process for image generation. Diffusion models have multiple denoising steps to generate high-fidelity images.
    </div>
</div>

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/diffusion_pipeline.png" alt="Steps of identity-preserving inpainting for a perfume bottle" class="img-fluid" %}
    </div>
</div>
<div class="caption">
    Overview of identity-preserving inpainting.
</div>

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/diffusion_ad.png" alt="Shoes and perfume bottles placed in generated scenes" class="img-fluid" %}
    </div>
</div>
<div class="caption">
    Example results of identity-preserving inpainting.
</div>

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/diffusion_analysis.png" alt="Shoe images with heat maps and segmentation maps" class="img-fluid" %}
    </div>
</div>
<div class="caption">
    Diffusion-based image semantic analysis.
</div>
