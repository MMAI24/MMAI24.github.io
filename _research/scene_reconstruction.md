---
layout: page
title: 3D/4D Scene Geometry & Motion
description: Reconstructing scenes and tracking objects from everyday videos and diverse cameras
img: /assets/img/research/area_scene.png
importance: 2
category: current research
related_publications: true
---

We build methods that recover the geometry of a scene, and the motion of what is in it, from everyday footage. Real footage is rarely ideal: the camera moves while objects move, and many cameras do not follow the simple perspective model that most methods assume.

## Recent work

**MoCA4D** tracks 3D bounding boxes in monocular video by separating the motion of the camera from the motion of each object. It lifts 2D boxes to 3D and corrects each new observation using only the current and past frames {% cite jeonMoCA4DMonocular3DBounding2026 %}. [Project page](https://jeoncwcw.github.io/moca4d/) · [Code](https://github.com/jeoncwcw/MoCA4D)

**Reconstruction beyond perspective cameras.** We are developing 3D reconstruction that generalizes across camera types, through geometry-aware reconstruction {% cite kimGeometryAware3DReconstruction2026 %} and GRACE, a camera-agnostic ray encoding {% cite kimGRACEGeneralizableCameraAgnostic2026 %}.
