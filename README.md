# Emotional AI — Beyond the Interface

<!-- original-canva-visuals -->
![Original academic presentation cover: Beyond the Interface](assets/images/portfolio/original-cover.png)

*Original academic presentation, Nicole Tresca and Pietro Giacalone, University of Bologna.*
<!-- /original-canva-visuals -->

Academic Human–Computer Interaction (HCI) project combining an experimental mobile application, image classification and adaptive user interface design.

**Current release:** educational website, retrospective product documentation and model recovery results. The original mobile application and recovered model are not distributed in this repository. A new interactive web application is planned, not deployed.

## Project overview

The original team project explored user-centered design, usability and affective computing. According to the original presentation, the team developed a mobile prototype using MIT App Inventor and Google Teachable Machine. Camera images were classified into four expression categories (Happy, Sad, Angry, Bored), with the predicted class informing visual feedback such as background colors and reaction icons. The original app source is currently unavailable, so its implementation cannot be independently reproduced here.

## Original application — implementation evidence

![Original academic slide 9: Dynamic UIs and MIT Blocks](assets/images/portfolio/original-mit-blocks.png)

*Original presentation, slide 9. Historical implementation evidence, not a screenshot of a currently deployed app.*

## Model recovery and preliminary findings

In December 2026, the original exported model dated 29 December 2025 was recovered from its hosted artifacts and tested locally using TensorFlow.js 4.22.0 (CPU). The recovered model has 538,708 parameters, a 224 × 224 × 3 input and four output scores.

- Model loading and synthetic inference succeeded.
- Three uniform images without faces all produced Sad as the highest-scoring class (74.56%, 81.66%, 90.24%).
- These negative controls reveal a concrete limitation: high output scores can occur for unsuitable inputs. They do not measure accuracy or establish a general class bias.
- The model files remain in a private local backup pending redistribution and data provenance review. The original training data and mobile app source are unavailable.

See the [model card and recovery results](docs/model-card.md) for the test conditions and limitations.

![Negative controls: Sad scores 74.56%, 81.66%, 90.24% for black, gray and white images without faces](assets/images/portfolio/model-negative-controls.svg)

*Local recovery experiment, 16 December 2026. Output scores are not accuracy or actual emotions.*

## Product management and roadmap

- [Product case study](docs/product-case-study.md) — Original project, product hypotheses, recovery findings and proposed redevelopment.
- [Product backlog](docs/product-backlog.md) — Priorities, acceptance criteria and planned validation.

## Explore the website

| Page | Content |
| --- | --- |
| [Home](index.html) | Introduction |
| [Evolution of HCI](Evolution.html) | Historical development of HCI |
| [Why the user matters](User.html) | User-centered design and emotion icons |
| [Future of HCI](Future.html) | AI and ethical considerations |
| [App concept](Download.html) | Original application and recovery status |
| [Team](Contact.html) | Project authors |

## Technology

| Original academic project | Portfolio refresh and recovery |
| --- | --- |
| MIT App Inventor | Refactored HTML5 and CSS3 website |
| Google Teachable Machine (image classification) | Vanilla JavaScript; jQuery removed |
| HTML, CSS and jQuery | TensorFlow.js 4.22.0 in a separate private test environment |

The website is static and needs no build step. The core content and navigation are designed to remain usable without JavaScript. Some illustrative images and fonts use external services. Full browser and accessibility validation remains pending.

## Run locally

```bash
git clone https://github.com/nikytresca-pixel/Emotional_AI_App_Project.git
cd Emotional_AI_App_Project
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/>. This runs the educational website, not the recovered classifier.

## Responsible AI and future work

Facial expressions do not establish a person's actual emotional state. The model has no verified face detector or rejection class, and its accuracy, calibration, robustness and demographic performance are unknown. No clinical, workplace, educational assessment or other high-stakes use is intended.

Future work: review original data and publication permissions, evaluate appropriate and inappropriate inputs, explore local browser inference and input rejection, provide voluntary participation and manual override, and validate usability before any interactive public demo. See the backlog for details.

## Authors and rights

Nicole Tresca and Pietro Giacalone — Master's degree programme in Digital Transformation Management, University of Bologna.

Original academic team project. Individual contributions are not yet documented. No open-source license has been assigned; redistribution rights for original media, third-party imagery and the model require review. Publication of this documentation does not grant those rights.
