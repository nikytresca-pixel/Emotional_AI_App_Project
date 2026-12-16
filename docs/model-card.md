# Model card — Emotional AI (recovered academic classifier)

**Status:** preliminary documentation of a recovered artifact; not a validated emotion recognition system or a released model.

## Provenance and technical details

The original academic presentation documents a mobile prototype built using MIT App Inventor and Google Teachable Machine. The exported model was recovered in December 2026. The training dataset, original application source, training procedure and original evaluation results are not available for inspection.

| Property | Recorded value |
| --- | --- |
| Model name | Modello Progetto Web |
| Metadata timestamp | 2025-12-29T21:04:15.548Z |
| Teachable Machine version | 2.4.10 |
| Original TensorFlow.js version (metadata) | 1.7.4 |
| Recovered runtime tested | TensorFlow.js 4.22.0, CPU |
| Parameters | 538,708 |
| Input | [null, 224, 224, 3] |
| Output for one image | [1, 4] |
| Classes | Happy, Sad, Angry, Bored (original label order) |
| Artifacts | metadata.json (265 bytes), model.json (91,916 bytes), model.weights.bin (2,154,832 bytes) |

The model is stored outside the public repository. Redistribution permissions and original dataset provenance have not been verified.

## Recovery experiments — 16 December 2026

The author ran a private local browser smoke test on a synthetic zero tensor. Loading and inference succeeded. Output scores were finite and summed to approximately one (1.0000000419). This establishes technical executability, not classification accuracy.

A second private image inference lab processed three uniform, face-free negative controls. The following values are transcribed from the author's reported browser output (rounded percentages).

| Input | Happy | Sad | Angry | Bored |
| --- | ---: | ---: | ---: | ---: |
| Black | 0.07% | 74.56% | 22.07% | 3.30% |
| Gray | 1.49% | 81.66% | 11.24% | 5.61% |
| White | 0.86% | 90.24% | 6.65% | 2.24% |

All three controls received Sad as the highest-scoring category. No ground-truth emotion exists for these images. A 90% maximum-score threshold would still accept the white image. This is a limited observation of unsuitable-input behavior, not evidence of population-level bias or a calibrated probability. No real-image evaluation or accuracy estimate has been completed.

<!-- original-canva-visuals -->
![Negative controls: black 74.56%, gray 81.66%, white 90.24% assigned to Sad](../assets/images/portfolio/model-negative-controls.svg)
<!-- /original-canva-visuals -->

## Intended scope and limitations

Experimental educational exploration of image classification and adaptive interfaces. Facial expressions cannot establish internal emotional states. There is no verified face detector or unknown/rejection class. The training population, dataset consent, representativeness, generalization, accuracy, calibration and subgroup performance are unknown. Not intended for diagnosis, surveillance, employment or educational assessment, or other high-stakes decisions.

## Future evaluation and safeguards

Review data provenance and rights; design an independent, consented evaluation protocol; assess unsuitable inputs, robustness, calibration and failure cases; investigate input gating and abstention; provide optional manual selection and clear user control. Any future browser demo should minimize data processing and verify that images and selections are not transmitted or retained. These safeguards are proposals, not implemented features.
