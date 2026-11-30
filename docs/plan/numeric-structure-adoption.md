# Writing numbers and operand-width structure

`WritingNumbers` is an organizational Area defined as: "The knowledge and conventions involved
in writing numbers using digit symbols, integer numerals, and written number names."
It is `partOf IntuitiveMathematics`, with exactly three constituent children: `DigitNotation`,
`NumberNameNotation`, and `IntegerNotation`. Each child is `partOf WritingNumbers` and retains
its existing `specializes NumberNotation` relationship.

`NumberNotation` retains its `specializes MathematicalNotation` relationship and its
`FormalMathematics` ancestry. The earlier broad intuitive placement of `NumberNotation`
is removed. The three selected notation topics now have both structural paths;
other notation topics remain outside this intuitive grouping.

| Example task | Direct Area | Placement through WritingNumbers |
| --- | --- | --- |
| Identify the digit symbols in 307. | `DigitNotation` | Included |
| Write 437 as four hundred thirty-seven. | `NumberNameNotation` | Included |
| Write negative three as -3, distinguishing it from -3.0. | `IntegerNotation` | Included |
| Explain why the 3 in 2.35 represents three tenths. | `DecimalNotation` | Outside this grouping |
| Explain the numerator, denominator, and fraction bar in 3/4. | `FractionNotation` | Outside this grouping |

`WritingNumbers` organizes these topics and is not itself eligible for direct labeling under
[ONT-E7](../content-evidence.md#ont-e7--label-observable-descriptors-not-organizational-nodes).
The three children remain eligible. Their definitions are unchanged: digit symbols can occur
in many numerical representations, and written number names are not limited to integer values.
The grouping therefore defines a subject boundary, not a restriction on every value or context
in which those subjects can be taught.

The separate constituent and specialization paths satisfy
[ONT-S4](../structure.md#ont-s4--composition-may-lead-into-specialization) and
[ONT-S5](../structure.md#ont-s5--review-the-entire-affected-structure).
`WritingNumbers` has only constituent children and does not specialize `NumberNotation`.
Existing progression links remain unchanged: `IntegerNotation expands DigitNotation`, while
`DecimalNotation` and `FractionNotation` expand `IntegerNotation`. Those progression links do
not give the latter two Areas membership in `WritingNumbers` or `IntuitiveMathematics`.

## Operand-width groups

`OperandDigitCount` and its four role groups organize digit-count distinctions. The immediate
`SingleDigit*` and `MultipleDigit*` members now use `partOf` for `DividendDigitCount`,
`DivisorDigitCount`, `LargestOperandDigitCount`, and `SmallestOperandDigitCount`. Their definitions
describe those distinctions rather than claiming an exact digit count. For example, a dividend
of 42 supports `TwoDigitDividend`, which specializes `MultipleDigitDividend`; the organizational
`DividendDigitCount` is not a separate observable claim. A dividend of 7 supports
`SingleDigitDividend`, not `MultipleDigitDividend`.

The four role groups become ineligible for direct labeling under ONT-E7. The 18 actual width
descriptors remain eligible. Exact widths retain their specialization of the corresponding
multiple-digit descriptor; existing width progression remains unchanged. No authored progression
relation uses one of the four role groups as an endpoint.

## Adoption still to decide

- Review any annotations or model vocabulary containing the four role-group identifiers before
  adopting a release. Their meaning and eligibility change together; the identifiers are retained.
- Keep `WritingNumbers` available for structural navigation without adding it to the vocabulary
  of eligible direct labels.
- These changes are included in [ontology v0.34.0](../releases/v0.34.0.md), following v0.33.0.
  Downstream adoption remains a separate step; unrelated progression changes are outside this update.
- Keep application activation rules separate. A policy admitting Arithmetic, IntuitiveMathematics,
  and FormalMathematics still covers the existing notation labels through their formal ancestry.
  A policy admitting only the first two includes the three selected notation topics through
  `WritingNumbers`, but not the broader `NumberNotation` family. Removing FormalMathematics also
  affects other subjects, including ArithmeticExpression, Operand, and Equation, and requires a
  separate decision.

The focused TypeScript regression checks the exact WritingNumbers membership, its organizational
eligibility, the children's preserved formal ancestry, excluded notation topics, role-group
eligibility, exact-width inheritance, and equality between eligible OperandDigitCount descendants
and the concrete width families. It runs in the existing client test flow and can also check a
supplied authored snapshot. Release publication and downstream adoption remain separate steps.
