# Emotional AI — Product Case Study

**Status:** retrospective portfolio documentation and proposed product discovery; not a record of completed user research or a deployed AI product.

## 1. Context and existing deliverable

Emotional AI is an academic team project by Nicole Tresca and Pietro Giacalone, Master's programme in Digital Transformation Management, University of Bologna. The existing repository contains a static educational website about Human–Computer Interaction (HCI), user-centered design, responsive interfaces, affective computing and responsible AI. Four visual concepts represent happiness, sadness, anger and boredom. The original presentation documents a mobile prototype built with MIT App Inventor and Google Teachable Machine, using camera-based image classification and adaptive visual feedback. Its source is unavailable. The exported classifier was recovered and executed locally in December 2026; see the [model card](model-card.md) for observed results. The classifier is not distributed here.

The portfolio refresh reorganized frontend assets, introduced shared CSS and JavaScript, corrected local links, and added keyboard focus styling, responsive navigation and reduced-motion support. These are implementation changes, not evidence of validated usability or accessibility conformance.

<!-- original-canva-visuals -->
### Original User-Centered Design lifecycle

![Original academic slide 14: The Development Life Cycle User-Centered Design](../assets/images/portfolio/original-ucd-lifecycle.png)

*Original presentation, slide 14. Historical design approach; not evidence of measured usability outcomes.*
<!-- /original-canva-visuals -->

## 2. Problem hypothesis

Digital interfaces can communicate feedback without taking sufficient account of a user's context or preferences. Emotion-related visual cues may support a more considerate interaction, but they can also be ambiguous, culturally dependent or unwanted. The opportunity is to explore supportive feedback without assuming that a system can reliably infer a person's internal state.

## 3. Product vision (proposal)

Explore an accessible, transparent interface that lets users explicitly select an emotional context and see an optional, non-judgmental visual response, while retaining control over the interaction.

**Candidate audience:** adult users interested in exploring emotion-aware interfaces and HCI concepts. This audience is a discovery hypothesis, not a validated market segment.

**Value proposition:** understandable visual feedback and user control, without requiring biometric inference or collection of sensitive data.

## 4. Discovery and user journey (hypotheses)

| Stage | Candidate user need | Design response to validate |
| --- | --- | --- |
| Understand | Know what the experience does | Explain the concept and limitations before interaction |
| Select | Express a state without being judged | Provide voluntary, clearly labelled choices and a skip option |
| Receive | Understand the feedback | Show an icon and concise text, not color alone |
| Control | Correct or end the interaction | Allow changing the selection and resetting the experience |

Proposed discovery: interview consenting adult participants about feedback preferences, then observe their use of a prototype. Record task completion and misunderstandings, not assumed emotions. No discovery interviews or results are claimed in this document.

## 5. Proposed MVP and scope

A small browser-based interaction using explicit user selection and deterministic feedback is a candidate MVP. It would reuse the four visual concepts and show a clear explanation of how feedback is generated.

In scope: optional selection, icon plus text feedback, reset, keyboard access, mobile layout and clear limitations. Out of scope: camera or microphone access, automatic emotion inference, persistent mood tracking, clinical advice, accounts, and claims about model accuracy. The proposed manual MVP is not currently implemented; it may serve as a fallback in a future redevelopment. Any optional classifier-driven interaction is a separate proposed increment, subject to input validation, consent, data provenance and model evaluation. The original academic prototype is distinct from these proposals.

## 5a. Recovery evidence and roadmap decision

The recovered classifier ran locally with TensorFlow.js 4.22.0 (538,708 parameters). Three uniform images without faces all received Sad as the highest-scoring class, including a white image with 90.24%. These tests do not establish accuracy. Prioritize input validation, uncertainty handling, voluntary participation and evaluation before any new interactive release. The current portfolio release is documentation-first; redevelopment is deferred.

## 6. Success measures (proposed, not measured)

| Measure | How to assess | Initial acceptance target |
| --- | --- | --- |
| Task completion | Observe selection and reset in a usability session | At least 90% of participants complete both tasks without assistance |
| Transparency | Ask users how the response was generated | At least 90% identify that the response follows their own selection |
| Keyboard access | Complete every core interaction using the keyboard | All core tasks operable without a mouse |
| Data minimization | Inspect network requests and browser storage during the interaction | No transmission or storage of the selected emotional state |

Targets are provisional design goals, not measured outcomes or statistically validated thresholds. Report sample size and limitations when testing.

## 7. Responsible AI and risks

- Emotional cues do not establish internal emotional states. Avoid claims of mind-reading, diagnosis or clinical effectiveness.
- Users must be able to decline, correct or reset feedback. Do not equate any single visual expression with a universal emotional meaning.
- Use text as well as images and color; test keyboard navigation, contrast and reduced motion.
- A future inference feature would require a separate purpose, consent, privacy and bias assessment, evaluation design and legal review before implementation.
- Review permissions for original media, third-party imagery and author information before deployment. Removing items from the website does not remove them from Git history.

## 8. Delivery and attribution

The existing academic project is jointly credited. The original presentation documents the application technology; individual contributions and original quantitative validation remain unconfirmed. Add a factual contribution statement after confirmation by the authors. Keep retrospective documentation and future proposals clearly separate from the original deliverable.

See the [proposed product backlog](product-backlog.md) for prioritized next steps.
