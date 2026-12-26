# Test Case Catalogue

The TypeScript suite mirrors the 59-scenario coverage of the companion Python + Playwright project. Parameterised cases are separate Playwright tests at runtime.

| Area | Scenarios | Coverage |
|---|---:|---|
| Authentication | 15 | Five demo personas, locked-out user, six invalid credential combinations, dismiss error, password masking, login controls |
| Inventory & products | 15 | Six products, name and price sorting, detail content, open/close each product, empty badge, add button state, add from detail |
| Cart | 8 | Single/multiple add, remove from inventory/cart, badge updates, continue shopping, persistence, checkout entry |
| Checkout | 13 | Happy path, four required-field cases, four valid customer-data cases, totals, two cancel paths, confirmation back action |
| Navigation & session | 8 | Menu links, logout, back navigation, reset cart, inventory sidebar, About link, protected inventory/cart routes |
| **Total** | **59** | |

## Notes
- Demo personas: `standard_user`, `problem_user`, `performance_glitch_user`, `error_user`, `visual_user`; locked persona: `locked_out_user`.
- The About-link scenario verifies the Sauce Labs destination link. The site may navigate in the same tab or a new tab depending on current implementation, so the test does not require a popup.
- Public demo behaviour can change. Investigate failures using Playwright traces and screenshots before changing expected behaviour.
- A passing run must be evidenced by an actual local or CI execution; this catalogue is not a claim that the TypeScript suite has already passed.
