---
layout: research
title: 3D/4D Scene Geometry & Motion
description: Reconstructing scenes and tracking objects from everyday videos and diverse cameras
summary: "Reconstructing scenes and tracking objects from everyday videos and diverse cameras. Our methods handle footage where the camera and the objects move at the same time, as well as fisheye and 360° images."
img: /assets/img/research/area_scene.jpg
hero:
  image: assets/img/research/hero/moca4d.jpg
  alt: A teddy bear in a 3D bounding box, tracked over time while the bear and the camera both move
  caption: "MoCA4D predicts camera motion and object motion alongside 3D bounding box tracks."
  url: https://jeoncwcw.github.io/moca4d/
importance: 2
category: current research
related_publications: true
---

We build methods that recover the geometry of a scene, and the motion of what is in it, from everyday footage. Real footage is rarely ideal: the camera moves while objects move, and many cameras do not follow the simple perspective model that most methods assume.

## Recent work

**MoCA4D** tracks 3D bounding boxes in monocular video by separating the motion of the camera from the motion of each object. It lifts 2D boxes to 3D and corrects each new observation using only the current and past frames {% cite jeonMoCA4DMonocular3DBounding2026 %}. [Project page](https://jeoncwcw.github.io/moca4d/) · [Code](https://github.com/jeoncwcw/MoCA4D)

**GRACE** extends 3D reconstruction beyond ordinary perspective cameras. Models trained on perspective images often break scenes apart when given fisheye or 360° images. GRACE predicts the viewing direction of each part of an image from the RGB input alone and adds it to a pretrained reconstruction model, so no camera parameters are needed at inference {% cite kimGRACEGeneralizableCameraAgnostic2026 %}. We also study geometry-aware reconstruction for non-perspective cameras {% cite kimGeometryAware3DReconstruction2026 %}.
