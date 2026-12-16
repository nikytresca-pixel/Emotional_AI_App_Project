# Emotional AI — Product backlog and roadmap

Retrospective planning for the original academic project and future redevelopment. P0 = next release prerequisites, P1 = prototype scope, P2 = later work. Implementation and verification are tracked separately.

| ID | Priority | Work item | Acceptance criteria | Status |
| --- | --- | --- | --- | --- |
| EA-01 | P0 | Explain original and current scope | Website and README distinguish historical app, recovery results and planned demo | Documentation updated |
| EA-02 | P0 | Keyboard and mobile navigation | Six pages reachable; visible focus; narrow screens and reduced motion checked | Implementation present; full manual verification pending |
| EA-03 | P0 | Remove external animation dependency | Core content and navigation usable without JS | jQuery removed; full browser verification pending |
| EA-04 | P0 | Publication rights and privacy | Confirm author credits, media and model rights; review personal material in history | Pending |
| EA-10 | P0 | Recover original model | Metadata, topology and weights available; successful local inference | Completed locally |
| EA-11 | P0 | Document initial model limits | Record negative controls, limitations and unknowns | Completed; see model card |
| EA-12 | P1 | Evaluate suitable and unsuitable inputs | Independent consented evaluation protocol; report results and limitations | Planned |
| EA-13 | P1 | Input gating and abstention | Evaluate unsuitable inputs and rejection; do not rely solely on maximum score | Planned |
| EA-05 | P1 | Voluntary manual selection | Four labeled choices and skip option | Planned fallback |
| EA-06 | P1 | Transparent feedback | Explain whether feedback follows manual choice or classifier output; icon plus text | Planned |
| EA-07 | P1 | User control | Change, reset or decline; verify no storage or transmission of choices | Planned |
| EA-14 | P1 | Optional local inference | Explicit consent, local processing, camera stop, rights review and appropriate-input safeguards | Planned; subject to evaluation |
| EA-08 | P1 | Usability evaluation | Consenting participants; documented task completion, comprehension and limitations | Planned |
| EA-09 | P2 | Reviewed public demo | Verified rights, accurate screenshots and release checks | Planned |

## Release sequence

1. Documentation-first portfolio update: publish the refactored educational website source and recorded model recovery findings; no live inference or model redistribution.
2. Private redevelopment: test and improve input validation, user control and adaptive UI; confirm scope and data provenance.
3. Validation: document actual model and usability results, and resolve outstanding rights and privacy concerns.
4. Optional public demo: deploy only after review. No claims of actual emotion detection or clinical effectiveness.
