---
layout: research
title: 3D/4D Human-Object Interaction
description: Reconstructing bodies, articulated hands, and the objects they hold from a single image or video
summary: "Reconstructing bodies, articulated hands, and the objects they hold from an ordinary image or video. We focus on contact, where a hand and an object hide each other and small errors leave fingers floating above a surface or cutting through it."
img: /assets/img/research/area_interaction.jpg
hero:
  image: assets/img/research/hero/hari4d.jpg
  alt: Video frames of people drinking coffee and carrying boxes, with their bodies, hands, and objects reconstructed in 3D
  caption: "HARI4D reconstructs the body, the hands, and the object from a single RGB video."
  url: https://virtualhumans.mpi-inf.mpg.de/hari4d/
importance: 1
category: current research
related_publications: true
---

People understand the world by handling it. We study how to recover that interaction in 3D and over time: the full body, the articulated hands, and the object being held, all from an ordinary image or video.

The hard part is contact. A hand and an object often hide each other, and small errors leave fingers floating above a surface or cutting through it. Our methods use the reconstructed object surface to correct the pose of the arm, wrist, and fingers together.

## Recent work

**HARI4D** reconstructs 4D human-object interaction, including finger articulation, from a single RGB video. It first places the person and the object at metric scale, then refines the reach of the arm and the touch of the hand against the nearby object surface. Because the refinement relies on local geometry, it can be applied to objects not seen in training {% cite kimHARI4DHandArticulationAware2026 %}. [Project page](https://virtualhumans.mpi-inf.mpg.de/hari4d/) · [Code](https://github.com/xiexh20/HARI4D)

**GraspHOI** addresses the same problem from a single in-the-wild image. It reconstructs the body, hands, and object separately, aligns them in one metric camera frame, and then optimizes the arm and fingers so that the hand rests on the object {% cite kimGraspHOIFullBody3D2026 %}. [Project page](https://simonkim4100.github.io/GraspHOI/) · [Code](https://github.com/SimonKim4100/GraspHOI)

**6-DoF object pose tracking** follows the position and orientation of an object in monocular video using learned depth and matching priors {% cite kimMonocular6DoFObject2026 %}.
