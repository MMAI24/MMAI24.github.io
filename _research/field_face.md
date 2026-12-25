---
layout: page
title: 2D/3D Face Vision & Graphics
description: 3D face shape & texture reconstruction, face alignment, face recognition
img: /assets/img/research/area_face.png
importance: 7
category: earlier work
related_publications: true
---

Understanding and generating human faces is a fundamental and important research topic within computer vision. PI has extensive experience in research and development related to human face analysis, spanning areas such as face detection, recognition, image synthesis, 3D face reconstruction, novel-view rendering of faces, and more. Many of these algorithms have been shipped to Microsoft Azure AI services and other products {% cite huangADNetLeveragingErrorBias2021 %}, {% cite huangFreeEnricherEnrichingFace2023 %}, {% cite kimLearningHighFidelityFace2021a %}.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/3dmm.png" title="example image" class="img-fluid" %}
    </div>
</div>
<div class="caption">
    Constructing 3D Face Morphable Model (3DMM) using a raw 3D scanned data.
</div>

In the context of 3D face reconstruction, a common approach involves utilizing a 3D face morphable model, which offers a robust prior understanding of human facial shape and texture.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/face_texture_teaser.jpg" title="example image" class="img-fluid" %}
    </div>
</div>
<div class="caption">
    Face Texture Completion.
</div>

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/adnetplus_ex.png" title="example image" class="img-fluid" %}
    </div>
</div>
<div class="caption">
    Face Alignment.
</div>

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/f1.png" title="example image" class="img-fluid" %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/f1.gif" title="example image" class="img-fluid" %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/f2.png" title="example image" class="img-fluid" %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/f2.gif" title="example image" class="img-fluid" %}
    </div>
</div>
