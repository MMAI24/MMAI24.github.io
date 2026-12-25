---
layout: page
title: Multimedia Generation & Editing
description: Computer vision algorithms using generative models
img: /assets/img/research/area_editing.png
importance: 5
category: earlier work
related_publications: true
---

Research in generative models has earned a significant attention following the remarkable success of models like ChatGPT and image generation services. Recently, PI has been engaged in developing diffusion model-based text-to-image inpainting algorithms for <a href='https://designer.microsoft.com/'>Microsoft Designer</a>.
Moreover, PI has substantial experience with traditional generative models such as variational autoencoders (VAEs), GANs (Generative Adversarial Networks), and their variants within projects focused on face and human image synthesis.
We will research across generating various modalities (image, 3D, motions, and so on) and applications.

<div align="center">
    <div class="row">
        <div class="col-sm mt-3 mt-md-0">
            {% include figure.liquid loading="eager" path="assets/img/research/diffusion.png" width=600 title="example image" class="img-fluid" %}
        </div>
    </div>
    <div class="caption">
        Diffusion process for image generation. Diffusion models have multiple denoising steps to generate high-fidelity images.
    </div>
</div>

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/diffusion_pipeline.png" title="example image" class="img-fluid" %}
    </div>
</div>
<div class="caption">
    Overview of identity preserving inpainting.
</div>

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/diffusion_ad.png" title="example image" class="img-fluid" %}
    </div>
</div>
<div class="caption">
    Example results of identity preserving inpainting.
</div>

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/diffusion_analysis.png" title="example image" class="img-fluid" %}
    </div>
</div>
<div class="caption">
    Diffusion-based image semantic analysis.
</div>
