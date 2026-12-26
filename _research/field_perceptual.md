---
layout: research
title: Perceptual Image Processing
description: Image & video quality assessment, AR/VR QoE assessment
summary: "Predicting how people perceive the quality of images, videos, and AR/VR content, including some of the first deep neural networks for this task."
img: /assets/img/research/area_perceptual.jpg
importance: 10
category: earlier work
related_publications: true
---

Digital images and videos are inevitably degraded in the process from content generation to consumption. The acquisition, transmission, scaling, format conversion, or compression of images and videos introduces various types of distortions, such as white noise, Gaussian blur, blocking artifacts, and banding artifacts. Moreover, there are often multiple interacting distortions, which greatly complicates the problem. Since human observers are the ultimate receivers of digital images and videos, quality metrics should be designed from a human-oriented perspective.
The PI was among the first to apply deep neural networks to image quality assessment
{% cite kimDeepConvolutionalNeural2017a %}, {% cite kimDeepBlindImage2017 %}, {% cite kimDeepBlindImage2018 %}, {% cite kimDeepCNNBasedBlind2019 %}, {% cite kimDeepLearningHuman2017 %}, {% cite kimDeepVideoQuality2018 %}, {% cite kimFullyDeepBlind2017 %}, {% cite kimMultipleLevelFeaturebased2018 %}, {% cite ohBlindDeepS3D2017 %}.

<div align="center">
    <div class="row">
        <div class="col-sm mt-3 mt-md-0">
            {% include figure.liquid loading="eager" path="assets/img/research/iqa_ssim.jpg" width=500 title="SSIM" class="img-fluid" %}
        </div>
    </div>
</div>
<div class="caption">
    Concept of classical image quality assessment. Even when various distortions have the same mean squared error, the perceived image quality can differ significantly among them.
</div>

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/research/deep_iqa.png" alt="Diagram of a deep network for image quality assessment" class="img-fluid" %}
    </div>
</div>
<div class="caption">
    Deep image quality assessment by employing pseudo ground-truth data.
</div>
