# Emotional AI — Proposed Product Backlog

This backlog is a portfolio planning exercise based on the current academic website. Priorities are provisional (P0 = release prerequisite, P1 = proposed MVP, P2 = later improvement). No item is represented as completed solely because it appears here.

| ID | Priority | User story / work item | Acceptance criteria | Status |
| --- | --- | --- | --- | --- |
| EA-01 | P0 | As a visitor, I want to understand the difference between the educational website and the standalone app. | The README and app page state what is available; no unverified download or model performance claim is displayed. | Implemented in source; release review pending |
| EA-02 | P0 | As a visitor, I want to navigate the site using a keyboard and mobile screen. | All six pages are reachable; visible focus; no essential content clipped at narrow widths; reduced-motion preference respected. | Implementation present; manual verification pending |
| EA-03 | P0 | As a visitor, I want to read the content even if the external animation library fails. | Core content and navigation remain visible when JavaScript or the jQuery CDN is unavailable. | Implemented in source; browser verification pending |
| EA-04 | P0 | As an author, I want publication permissions and credits to be clear. | Review unused personal media, original QR destination and third-party assets; record permissions and agreed credits before deployment. | Pending review |
| EA-05 | P1 | As a user, I want to select an emotional context voluntarily. | Four labelled choices and a skip option are available; no camera or microphone permission is requested. | Proposed |
| EA-06 | P1 | As a user, I want to understand why feedback appears. | The selected state maps to an icon and text; the interface explains that feedback is rule-based, not inferred by AI. | Proposed |
| EA-07 | P1 | As a user, I want to change or reset my choice. | All previous feedback can be cleared; the selection can be changed without reloading; state is not transmitted or persisted. | Proposed |
| EA-08 | P1 | As a product team, we want to evaluate usability. | Agree on a test protocol, recruit consenting participants, report task completion, comprehension and limitations without inventing results. | Proposed |
| EA-09 | P2 | As a portfolio visitor, I want to access a reviewed live demo and understand the team contribution. | Live link and accurate screenshots are available; author contributions and project scope are confirmed. | Proposed |

## Proposed roadmap

1. **Release readiness:** verify the refactored website, resolve privacy and asset rights concerns, add graceful fallback for external dependency failures.
2. **Discovery and prototype:** confirm audience and needs; build a minimal user-controlled feedback demo only if scope is agreed.
3. **Validation:** run usability checks; document actual results and revise the backlog.
4. **Portfolio release:** publish the reviewed website, add screenshots and confirmed contribution statement. Automatic emotion inference remains outside the proposed MVP.
