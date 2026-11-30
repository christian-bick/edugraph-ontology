# Number notation and operand-width structure

The authored changes add `NumberNotation partOf IntuitiveMathematics` while retaining
`NumberNotation specializes MathematicalNotation` and its `FormalMathematics` ancestry.
The 11-member NumberNotation subtree therefore has both structural paths. This includes
`ComplexPolarNotation` and `ComplexExponentialNotation`; field membership is not a difficulty
rating. Connecting written numbers and number names to represented quantities belongs to the development
from direct experience to abstract representations. The change leaves descriptor identifiers
and direct-label eligibility unchanged.

`OperandDigitCount` and its four role groups organize digit-count distinctions. The immediate
`SingleDigit*` and `MultipleDigit*` members now use `partOf` for `DividendDigitCount`,
`DivisorDigitCount`, `LargestOperandDigitCount`, and `SmallestOperandDigitCount`. Their definitions
describe those distinctions rather than claiming an exact digit count. For example, a dividend
of 42 supports `TwoDigitDividend`, which specializes `MultipleDigitDividend`; the organizational
`DividendDigitCount` is not a separate observable claim. A dividend of 7 supports
`SingleDigitDividend`, not `MultipleDigitDividend`.

The four role groups become ineligible for direct labeling under
[ONT-E7](../content-evidence.md#ont-e7--label-observable-descriptors-not-organizational-nodes).
The 18 actual width descriptors remain eligible. Exact widths retain their specialization of
the corresponding multiple-digit descriptor; existing width progression remains unchanged.
No authored progression relation uses one of the four role groups as an endpoint.
The structural paths follow [ONT-S4](../structure.md#ont-s4--composition-may-lead-into-specialization).

## Adoption still to decide

- Review any annotations or model vocabulary containing the four role-group identifiers before
  adopting a release. Their meaning and eligibility change together; the identifiers are retained.
- This branch starts from ontology v0.33.0. Choose a release for downstream adoption separately;
  unrelated progression changes are outside this structural update.
- Keep application activation rules separate. Replacing the union of Arithmetic,
  IntuitiveMathematics, and FormalMathematics with just the first two loses 67 Areas in the earlier
  structure. The additional NumberNotation path recovers 11, leaving 56 outside the union,
  including 54 label-eligible Areas such as ArithmeticExpression, Operand, and Equation.
  A domain-policy change needs its own decision; it is not implied by these structural edits.

The focused TypeScript regression checks the additional notation path, preserved formal ancestry,
role-group eligibility, exact-width inheritance, and equality between eligible OperandDigitCount
descendants and the concrete width families. It runs in the existing client test flow and can
also check a supplied authored snapshot. Full release verification and downstream adoption
remain separate from this focused source preparation.
