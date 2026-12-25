---
layout: page
title: Weight-Space Learning
description: Treating trained neural networks as data to understand what they have learned
img: /assets/img/research/area_weight_space.png
importance: 4
category: current research
related_publications: true
---

Public repositories now hold very large numbers of trained models, many with little documentation. Weight-space learning treats the networks themselves as data: given only a model's weights, what can we tell about what it has learned?

## Recent work

**DSProbe** starts from the observation that models fine-tuned from the same pretrained network differ by their displacement from that shared origin. Probing this displacement, rather than the raw weights, gives a clearer signal of what each model learned. The method also learns a shared reference to subtract, and it improves on prior results on the Model Jungle benchmark while using fewer probes {% cite shinReferenceMattersDisplacement2027 %}.
