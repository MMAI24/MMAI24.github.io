---
layout: research
title: 3D Human Vision & Graphics
description: 3D human pose estimation and tracking, NeRF-based novel view and pose rendering of humans
summary: "3D human pose tracking, dance motion generation from music, garment reconstruction, and rendering people from new viewpoints and in new poses."
img: /assets/img/research/area_human.jpg
importance: 8
category: earlier work
related_publications: true
---

Creating high-fidelity human avatars is important for AR and VR applications. It requires robust algorithms, including 3D human body and pose reconstruction, generation, and realistic rendering. While at Microsoft Research Asia, the PI contributed to multiple projects focused on these topics {% cite gaoMPSNeRFGeneralizable3D2022a %}, {% cite kimMNETMusicDrivenPluralistic2023 %}. We have also worked on reconstructing realistic clothing from images {% cite leeDoubleReverseDiffusion2024 %}.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/sl_data.png" alt="A signer with body and hand poses at increasing detail" class="img-fluid" %}
    </div>
</div>
<div class="caption">
    Human pose tracking of sign language videos. Accurate human body and hand pose tracking with weakly synchronized multi-view videos.
</div>

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/mnet_generation_diversity.png" alt="Several dance motions generated from the same starting poses" class="img-fluid" %}
    </div>
</div>
<div class="caption">
    Dance motion generation conditioned on various music sequences.
</div>

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/mps_pipeline.png" alt="Diagram of the MPS-NeRF method" class="img-fluid" %}
    </div>
</div>
<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/mps_teaser.png" alt="A person rendered from new viewpoints and in new poses" class="img-fluid" %}
    </div>
</div>
<div class="caption">
    MPS-NeRF. Model & pose agnostic NeRF-based human rendering.
</div>

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0">
        {% include video.liquid path="assets/img/research/mpsnerf_demo.mp4" width="100%" class="img-fluid rounded z-depth-1" controls=true autoplay=true %}
    </div>
</div>
<div class="caption">
    MPS-NeRF demo video.
</div>
