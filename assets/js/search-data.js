// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-research",
          title: "research",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "dropdown-pi",
              title: "PI",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "";
              },
            },{id: "dropdown-graduate-students",
              title: "Graduate Students",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "";
              },
            },{id: "dropdown-undergraduate-interns",
              title: "Undergraduate Interns",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "";
              },
            },{id: "dropdown-alumni",
              title: "Alumni",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "";
              },
            },{id: "nav-teaching",
          title: "teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-contact",
          title: "contact",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/contact/";
          },
        },{id: "members-haechan-shin",
          title: 'Haechan Shin',
          description: "M.S. (Mar 2026–Now)",
          section: "Members",handler: () => {
              window.location.href = "/members/Haechan_Shin/";
            },},{id: "members-hankyeol-lee",
          title: 'Hankyeol Lee',
          description: "M.S. (Mar 2025–Feb 2027)",
          section: "Members",handler: () => {
              window.location.href = "/members/Hankyeol_Lee/";
            },},{id: "members-hyeonjeong-kim",
          title: 'Hyeonjeong Kim',
          description: "M.S. (Mar 2025–Now)",
          section: "Members",handler: () => {
              window.location.href = "/members/Hyeonjeong_Kim/";
            },},{id: "members-hyungyum-jang",
          title: 'Hyungyum Jang',
          description: "M.S. (Mar 2026–Now)",
          section: "Members",handler: () => {
              window.location.href = "/members/Hyungyum_Jang/";
            },},{id: "members-jaegwan-roh",
          title: 'Jaegwan Roh',
          description: "M.S./Ph.D. (Mar 2025–Now)",
          section: "Members",handler: () => {
              window.location.href = "/members/Jaegwan_Roh/";
            },},{id: "members-jaehun-kim",
          title: 'Jaehun Kim',
          description: "M.S./Ph.D. (Sep 2024–Now)",
          section: "Members",handler: () => {
              window.location.href = "/members/Jaehun_Kim/";
            },},{id: "members-jinseong-kim",
          title: 'Jinseong Kim',
          description: "M.S. (Sep 2025–Now)",
          section: "Members",handler: () => {
              window.location.href = "/members/Jinseong_Kim/";
            },},{id: "members-jongyoo-kim",
          title: 'Jongyoo Kim',
          description: "Principal Investigator",
          section: "Members",handler: () => {
              window.location.href = "/members/Jongyoo_Kim/";
            },},{id: "members-jungwoon-kang",
          title: 'Jungwoon Kang',
          description: "M.S. (Sep 2025–Now)",
          section: "Members",handler: () => {
              window.location.href = "/members/Jungwoon_Kang/";
            },},{id: "members-semin-kim",
          title: 'Semin Kim',
          description: "M.S. (Sep 2025–Feb 2027)",
          section: "Members",handler: () => {
              window.location.href = "/members/Semin_Kim/";
            },},{id: "members-seongdo-kim",
          title: 'Seongdo Kim',
          description: "M.S. (Mar 2026–Now)",
          section: "Members",handler: () => {
              window.location.href = "/members/Seongdo_Kim/";
            },},{id: "members-wooyeol-baek",
          title: 'Wooyeol Baek',
          description: "M.S./Ph.D. (Mar 2026–Now)",
          section: "Members",handler: () => {
              window.location.href = "/members/Wooyeol_Baek/";
            },},{id: "members-yiwon-yu",
          title: 'Yiwon Yu',
          description: "M.S. (Mar 2026–Now)",
          section: "Members",handler: () => {
              window.location.href = "/members/Yiwon_Yu/";
            },},{id: "news-mmai-lab-homepage-is-now-live",
          title: 'MMAI Lab homepage is now live.',
          description: "",
          section: "News",},{id: "news-jaehun-kim-joined-mmai-lab-as-an-m-s-ph-d-student",
          title: 'Jaehun Kim joined MMAI Lab as an M.S./Ph.D. student.',
          description: "",
          section: "News",},{id: "news-jaegwan-roh-joined-mmai-lab-as-an-m-s-ph-d-student-hankyeol-lee-and-hyeonjeong-kim-joined-as-m-s-students",
          title: 'Jaegwan Roh joined MMAI Lab as an M.S./Ph.D. student. Hankyeol Lee and Hyeonjeong...',
          description: "",
          section: "News",},{id: "news-jungwoon-kang-jinseong-kim-and-semin-kim-joined-mmai-lab-as-m-s-students",
          title: 'Jungwoon Kang, Jinseong Kim, and Semin Kim joined MMAI Lab as M.S. students....',
          description: "",
          section: "News",},{id: "news-our-paper-revive-3d-refinement-via-encoded-voluminous-inflated-prior-for-volume-enhancement-was-accepted-at-cvpr-2026",
          title: 'Our paper “REVIVE 3D: Refinement via Encoded Voluminous Inflated prior for Volume Enhancement”...',
          description: "",
          section: "News",},{id: "news-wooyeol-baek-joined-mmai-lab-as-an-m-s-ph-d-student-seongdo-kim-haechan-shin-yiwon-yu-and-hyungyum-jang-joined-as-m-s-students",
          title: 'Wooyeol Baek joined MMAI Lab as an M.S./Ph.D. student. Seongdo Kim, Haechan Shin,...',
          description: "",
          section: "News",},{id: "news-our-collaborative-paper-an-ai-driven-wearable-conformal-ring-system-for-real-time-and-user-independent-sign-language-interpretation-was-published-in-science-advances",
          title: 'Our collaborative paper “An AI-driven, wearable, conformal ring system for real-time and user-independent...',
          description: "",
          section: "News",},{id: "news-our-preprint-sherpa-style-aware-adaptation-for-open-domain-panorama-generation-is-now-available-on-arxiv",
          title: 'Our preprint “SHERPA: Style-Aware Adaptation for Open-Domain Panorama Generation” is now available on...',
          description: "",
          section: "News",},{id: "news-our-preprint-grasphoi-full-body-3d-human-object-reconstruction-with-articulated-hands-from-a-single-in-the-wild-image-project-page-is-now-available-on-arxiv",
          title: 'Our preprint “GraspHOI: Full-Body 3D Human-Object Reconstruction with Articulated Hands from a Single...',
          description: "",
          section: "News",},{id: "news-two-papers-training-free-identity-centered-source-to-video-similarity-review-for-copyright-risk-analysis-and-monocular-6-dof-object-pose-tracking-with-learned-depth-and-matching-priors-were-accepted-at-apsipa-asc-2026",
          title: 'Two papers (“Training-Free Identity-Centered Source-to-Video Similarity Review for Copyright-Risk Analysis” and “Monocular 6-DoF...',
          description: "",
          section: "News",},{id: "news-our-preprint-hari4d-hand-articulation-aware-4d-reconstruction-of-human-object-interaction-project-page-is-now-available-on-arxiv",
          title: 'Our preprint “HARI4D: Hand-Articulation Aware 4D Reconstruction of Human-Object Interaction” (Project Page) is...',
          description: "",
          section: "News",},{id: "news-our-preprint-moca4d-monocular-3d-bounding-box-lifting-and-tracking-with-camera-and-object-motion-project-page-is-now-available-on-arxiv",
          title: 'Our preprint “MoCA4D: Monocular 3D Bounding Box Lifting and Tracking with Camera and...',
          description: "",
          section: "News",},{id: "news-two-papers-preserve-what-is-seen-complete-what-is-not-completion-aware-output-space-adaptation-for-image-to-panorama-generation-and-geometry-aware-3d-reconstruction-beyond-perspective-cameras-were-accepted-at-acm-siggraph-cvmp-2026",
          title: 'Two papers (“Preserve What Is Seen, Complete What Is Not: Completion-Aware Output-Space Adaptation...',
          description: "",
          section: "News",},{id: "news-congratulations-to-hankyeol-lee-and-semin-kim-on-completing-their-m-s-program-at-mmai-lab",
          title: 'Congratulations to Hankyeol Lee and Semin Kim on completing their M.S. program at...',
          description: "",
          section: "News",},{id: "news-our-paper-the-reference-matters-displacement-probing-for-weight-space-learning-was-accepted-at-iclr-2027",
          title: 'Our paper “The Reference Matters: Displacement Probing for Weight-Space Learning” was accepted at...',
          description: "",
          section: "News",},{id: "news-our-preprint-grace-generalizable-camera-agnostic-ray-encoding-for-3d-reconstruction-is-now-available-on-arxiv",
          title: 'Our preprint “GRACE: Generalizable Camera-Agnostic Ray Encoding for 3D Reconstruction” is now available...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{id: "research-diffusion-flow-based-generation",
          title: 'Diffusion-/Flow-based Generation',
          description: "Modeling data distributions via diffusion processes and flow matching for efficient generative learning.",
          section: "Research",handler: () => {
              window.location.href = "/research/field_diffusion/";
            },},{id: "research-2d-3d-face-vision-amp-graphics",
          title: '2D/3D Face Vision &amp;amp; Graphics',
          description: "3D face shape &amp; texture reconstruction, face alignment, face recognition",
          section: "Research",handler: () => {
              window.location.href = "/research/field_face/";
            },},{id: "research-multimedia-generation-amp-editing",
          title: 'Multimedia Generation &amp;amp; Editing',
          description: "Computer vision algorithms using generative models",
          section: "Research",handler: () => {
              window.location.href = "/research/field_generative/";
            },},{id: "research-3d-human-vision-amp-graphics",
          title: '3D Human Vision &amp;amp; Graphics',
          description: "3D human pose estimation and tracking, NeRF-based novel view and pose rendering of humans",
          section: "Research",handler: () => {
              window.location.href = "/research/field_human/";
            },},{id: "research-perceptual-image-processing",
          title: 'Perceptual Image Processing',
          description: "Image &amp; video quality assessment, AR/VR QoE assessment",
          section: "Research",handler: () => {
              window.location.href = "/research/field_perceptual/";
            },},{id: "research-text-guided-3d-texture-generation",
          title: 'Text-Guided 3D Texture Generation',
          description: "Generating photorealistic textures for 3D objects from text prompts",
          section: "Research",handler: () => {
              window.location.href = "/research/field_texture/";
            },},{id: "research-image-panorama-amp-3d-generation",
          title: 'Image, Panorama &amp;amp; 3D Generation',
          description: "Creating and editing images, 360° panoramas, and 3D assets with diffusion and flow models",
          section: "Research",handler: () => {
              window.location.href = "/research/generative_models/";
            },},{id: "research-3d-4d-human-object-interaction",
          title: '3D/4D Human-Object Interaction',
          description: "Reconstructing bodies, articulated hands, and the objects they hold from a single image or video",
          section: "Research",handler: () => {
              window.location.href = "/research/human_object_interaction/";
            },},{id: "research-learning-from-model-weights",
          title: 'Learning from Model Weights',
          description: "Treating trained neural networks as data to understand what they have learned",
          section: "Research",handler: () => {
              window.location.href = "/research/learning_from_model_weights/";
            },},{id: "research-3d-4d-scene-geometry-amp-motion",
          title: '3D/4D Scene Geometry &amp;amp; Motion',
          description: "Reconstructing scenes and tracking objects from everyday videos and diverse cameras",
          section: "Research",handler: () => {
              window.location.href = "/research/scene_reconstruction/";
            },},{id: "research-trustworthy-generative-ai",
          title: 'Trustworthy Generative AI',
          description: "Watermarking, concept erasure, and detection of AI-generated content",
          section: "Research",handler: () => {
              window.location.href = "/research/trustworthy_generative_ai/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6A%79.%6B%69%6D@%79%6F%6E%73%65%69.%61%63.%6B%72", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/jongyookim", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=2Q07zusAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
