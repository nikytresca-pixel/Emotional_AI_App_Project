# Emotional AI — Human–Computer Interaction

An academic web project exploring human-centered design, affective computing, and the role of artificial intelligence in digital interactions.

## Overview

The website introduces the evolution of Human–Computer Interaction (HCI), the importance of user-centered and responsive design, and the opportunities and limitations of emotionally adaptive interfaces. It illustrates four emotional states through visual interface concepts: happiness, sadness, anger, and boredom.

The repository is a **static presentation website**, not a standalone emotion-recognition application. The underlying application, model, training data, and evaluation are not included here. No claim about emotion-recognition accuracy or clinical effectiveness is made.

## Explore the project

| Page | Content |
| --- | --- |
| [Home](index.html) | Introduction to the project |
| [Evolution of HCI](Evolution.html) | Historical development of HCI |
| [Why the user matters](User.html) | User-centered design, responsive interfaces, and emotion icons |
| [Future of HCI](Future.html) | AI, affective computing, and ethical considerations |
| [App concept](Download.html) | Application concept and availability status |
| [Team](Contact.html) | Project authors |

## Product Management Case Study

This retrospective case study explores the product management
dimension of Emotional AI, distinguishing the existing academic
deliverable from proposed future developments.

- [Product Case Study](docs/product-case-study.md) — Product vision, user needs, MVP scope, success metrics and Responsible AI.
- [Product Backlog & Roadmap](docs/product-backlog.md) — Prioritized user stories, acceptance criteria and delivery planning.

## Technology

- HTML5 and CSS3
- Vanilla JavaScript (no external JavaScript library required)
- Responsive layout and animated visual elements

## Project structure

- Root HTML files: website pages and legacy homepage redirect.
- `assets/css/`: shared, page-specific and accessibility styles.
- `assets/js/`: optional shared decorative background.
- `assets/images/`: images used by the website and favicon.
- Unused original media remain at the repository root pending rights and privacy review.

## Run locally

Clone the repository and serve the files using Python 3 (no Python packages or build step required):

```bash
git clone https://github.com/nikytresca-pixel/Emotional_AI_App_Project.git
cd Emotional_AI_App_Project
python3 -m http.server 8000
```

Open <http://localhost:8000/> in a browser. The core navigation and content work without JavaScript. The decorative background uses local JavaScript; external fonts and some illustrative images still require an internet connection.

## Responsible AI and limitations

- Emotional expressions are not reliable ground truth for a person's internal state. Any future inference feature would require careful validation across users and contexts.
- A future implementation should address informed consent, data minimization, uncertainty, bias, accessibility, and user control.
- The current website is educational and is not intended for diagnosis, treatment, or high-stakes decisions.
- The original app download QR code is not displayed in the revised website until its destination, availability, and privacy implications are verified.

## Future improvements

- Document the intended audience, user needs, and product requirements.
- Add an independently verified app demo and screenshots, if available and authorized.
- Evaluate keyboard navigation, responsive layout and accessibility in multiple browsers.
- Verify image attribution, external dependencies, and publication permissions.
- Document individual team contributions and any usability evaluation with supporting evidence.

## Authors

Nicole Tresca and Pietro Giacalone — Master's degree programme in Digital Transformation Management, University of Bologna.

Academic team project. Individual contributions are not specified here pending confirmation by the authors.

## License

No open-source license has been assigned. A license and the rights to redistribute third-party assets should be agreed before reuse or redistribution.
