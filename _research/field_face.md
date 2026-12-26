---
layout: research
title: 2D/3D Face Vision & Graphics
description: 3D face shape & texture reconstruction, face alignment, face recognition
summary: "Face alignment, 3D face shape and texture reconstruction, and face recognition. Many of these algorithms shipped in Microsoft products."
img: /assets/img/research/area_face.jpg
importance: 7
category: earlier work
related_publications: true
---

Understanding and generating human faces is a fundamental and important research topic within computer vision. The PI has extensive experience in research and development related to human face analysis, spanning areas such as face detection, recognition, image synthesis, 3D face reconstruction, novel-view rendering of faces, and more. Many of these algorithms have shipped in Microsoft Azure AI services and other products {% cite huangADNetLeveragingErrorBias2021 %}, {% cite huangFreeEnricherEnrichingFace2023 %}, {% cite kimLearningHighFidelityFace2021a %}.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/3dmm.png" alt="3D face scans and the facial expressions of a morphable model" class="img-fluid" %}
    </div>
</div>
<div class="caption">
    Constructing a 3D morphable face model (3DMM) from raw 3D scan data.
</div>

In the context of 3D face reconstruction, a common approach involves utilizing a 3D face morphable model, which offers a robust prior understanding of human facial shape and texture.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/face_texture_teaser.jpg" alt="Face photos with completed textures and renderings from new angles" class="img-fluid" %}
    </div>
</div>
<div class="caption">
    Face Texture Completion.
</div>

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/adnetplus_ex.png" alt="Faces with detected landmarks" class="img-fluid" %}
    </div>
</div>
<div class="caption">
    Face Alignment.
</div>

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/f1.png" alt="Face rendered in 3D" class="img-fluid" %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/f1.gif" alt="The same face turning" class="img-fluid" %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/f2.png" alt="Another face rendered in 3D" class="img-fluid" %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/f2.gif" alt="The same face turning" class="img-fluid" %}
    </div>
</div>
