# Arithmetic expressions, writing numbers and operand-width structure

The three-topic WritingNumbers group and operand-width structure shipped in
[v0.34.0](../releases/v0.34.0.md). [v0.35.0](../releases/v0.35.0.md) adds decimal and fraction notation
to WritingNumbers and gives ArithmeticExpression an Arithmetic parent. Consumer adoption remains
a separate step.

The subsequent [ArithmeticEvaluation restructuring](arithmetic-evaluation-structure.md) ships in
[v0.36.0](../releases/v0.36.0.md). It adds Arithmetic membership for grouping and precedence through an
organizational ArithmeticEvaluation; the release comparisons below describe the v0.35.0 checkpoint.

## Writing numbers

`WritingNumbers` is an organizational Area defined as: "The knowledge and conventions involved
in writing numbers using digit symbols, integer numerals, decimal notation, fraction notation,
and written number names."
It is `partOf IntuitiveMathematics`, with exactly five constituent children: `DigitNotation`,
`NumberNameNotation`, `IntegerNotation`, `DecimalNotation`, and `FractionNotation`. Each child is
`partOf WritingNumbers` and retains its existing `specializes NumberNotation` relationship.

`NumberNotation` retains its `specializes MathematicalNotation` relationship and its
`FormalMathematics` ancestry. The five selected notation topics have both structural paths;
NumberNotation itself and other notation topics remain outside this intuitive grouping.

| Example task | Direct Area | Placement through WritingNumbers |
| --- | --- | --- |
| Identify the digit symbols in 307. | `DigitNotation` | Included |
| Write 437 as four hundred thirty-seven. | `NumberNameNotation` | Included |
| Write negative three as -3, distinguishing it from -3.0. | `IntegerNotation` | Included |
| Write 2.35 for two and thirty-five hundredths. | `DecimalNotation` | Included |
| Write 3/4 and explain its numerator, denominator, and fraction bar. | `FractionNotation` | Included |
| Explain what the percent sign means in 25%. | `PercentageNotation` | Outside this grouping |

`WritingNumbers` organizes these topics and is not itself eligible for direct labeling under
[ONT-E7](../content-evidence.md#ont-e7--label-observable-descriptors-not-organizational-nodes).
The five children remain eligible. Their definitions are unchanged: digit symbols can occur
in many numerical representations, and written number names are not limited to integer values.
The grouping therefore defines a subject boundary, not a restriction on every value or context
in which those subjects can be taught.

The added topics concern foundational written representations, not arithmetic on decimal or
fractional values. Merely using those representations does not establish a notation-learning
claim; apply [ONT-D5](../descriptors.md#ont-d5--distinguish-learning-about-notation-from-using-notation).
For example, adding two fractions does not by itself warrant a separate FractionNotation label.

The separate constituent and specialization paths satisfy
[ONT-S4](../structure.md#ont-s4--composition-may-lead-into-specialization) and
[ONT-S5](../structure.md#ont-s5--review-the-entire-affected-structure).
`WritingNumbers` has only constituent children and does not specialize `NumberNotation`.
Existing progression links remain unchanged: `IntegerNotation expands DigitNotation`, while
`DecimalNotation` and `FractionNotation` expand `IntegerNotation`. Their new intuitive ancestry
comes from the explicit constituent edges, not those progression links. PercentageNotation
expands DecimalNotation but does not thereby gain membership in WritingNumbers.

## Arithmetic expressions

`ArithmeticExpression` is now `partOf Arithmetic` while retaining `specializes MathematicalExpression`
and its FormalMathematics ancestry. Interpreting or constructing `2 × (8 + 7)` concerns numerical
values and arithmetic operations even when the learner is not asked to calculate its value.
Its definition already expresses that boundary, so only its placement changes.

`MathematicalExpression`, `AlgebraicExpression`, and `PiecewiseExpression` retain their existing
placement. General `GroupingSymbol` and `OrderOfOperations` also remain in ExpressionStructure:
parentheses in `3(x + 2)` and precedence in `a + b × c` concern symbolic expressions as well.
The new Arithmetic membership of one numeric expression concept does not transfer to its
specialization parent or siblings.

ArithmeticExpression, DecimalNotation and FractionNotation have no structural children. Their
new composition paths preserve label eligibility and their existing specialization paths.
The affected parents have only constituent children, so the complete structure continues to
satisfy ONT-S4 and ONT-S5. Identifiers, dimensions, constraints and progression relations are
unchanged. Only WritingNumbers' definition and examples broaden to match its expanded membership.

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
- The operand-width changes and first three writing topics are included in ontology v0.34.0.
  The added notation topics and ArithmeticExpression placement are included in ontology v0.35.0
  and need explicit consumer adoption; unrelated progression changes are outside this update.
- Keep application activation rules separate. A policy admitting Arithmetic, IntuitiveMathematics,
  and FormalMathematics still covers the existing notation labels through their formal ancestry.
  A policy admitting only the first two will also reach DecimalNotation and FractionNotation
  through WritingNumbers, and ArithmeticExpression through Arithmetic, after adoption. It does
  not include the broader NumberNotation family. In v0.35.0, removing FormalMathematics still
  affects GroupingSymbol, OrderOfOperations, Operand and Equation. The v0.36.0 follow-up changes
  the first two placements; v0.37.0 restores their v0.35.0 placement and the former
  IteratedOperation specialization. Consumers must rerun the comparison after adoption.
  Application activation remains a separate decision.

The focused TypeScript regression checks the exact WritingNumbers membership, its organizational
eligibility, the children's preserved formal ancestry, excluded notation topics, the isolated
ArithmeticExpression placement, role-group eligibility, exact-width inheritance, and equality
between eligible OperandDigitCount descendants and the concrete width families. It runs in the
existing client test flow and can also check a supplied authored snapshot. The full Docker build
runs both generated clients, ontology validation, documentation checks and package verification
under [ONT-W3](../change-review.md#ont-w3--verify-and-report-the-actual-change).
