# Arithmetic evaluation as an organizational Area

Historical v0.36.0 decision, **superseded by [v0.37.0](../releases/v0.37.0.md)**. The structure
below was published in v0.36.0 and is retained as its rationale and adoption record. v0.37.0
restores the v0.35.0 structure: general grouping and precedence remain within ExpressionStructure,
IteratedOperation specializes ArithmeticEvaluation, and ArithmeticEvaluation is eligible again.
The proposed further Operand/Factor/Term membership additions are not adopted. Application coverage
for genuine formal companions belongs in the application policy; it does not require extending
these general syntax families into Arithmetic. Published v0.36.0 artifacts remain available.

ArithmeticEvaluation organizes the methods and conventions used to formulate and evaluate
numerical expressions and statements. Its three constituents are IteratedOperation,
GroupingSymbol and OrderOfOperations. This placement describes their contribution to arithmetic
evaluation while preserving the general expression-structure role of grouping and precedence.

## Structure and examples

```mermaid
flowchart BT
  IteratedOperation -->|partOf| ArithmeticEvaluation
  GroupingSymbol -->|partOf| ArithmeticEvaluation
  OrderOfOperations -->|partOf| ArithmeticEvaluation
  ArithmeticEvaluation -->|partOf| Arithmetic
  GroupingSymbol -->|partOf| ExpressionStructure
  OrderOfOperations -->|partOf| ExpressionStructure
  ExpressionStructure -->|partOf| FormalMathematics
```

| Example | Evidenced constituent |
| --- | --- |
| Treat `(2 + 3)` as a unit when evaluating `(2 + 3) × 4`. | GroupingSymbol |
| Evaluate `2 + 3 × 4` as 14 by applying multiplication before addition. | OrderOfOperations |
| Evaluate `3 + 3 + 3` as 9 by repeatedly adding the same value. | IteratedOperation |

Grouping and precedence also apply to symbolic expressions such as `3(x + 2)` and `a + b × c`.
Their definitions and ExpressionStructure parent remain unchanged. Constituent membership is
not exclusive domain typing: the additional Arithmetic path does not restrict those concepts
to numerical expressions or transfer Arithmetic membership to the whole ExpressionStructure
family. Apply [ONT-S1](../structure.md#ont-s1--partof-organizes-constituents) and
[ONT-D5](../descriptors.md#ont-d5--distinguish-learning-about-notation-from-using-notation)
when distinguishing a taught notation concept from an incidental symbol.

The former specialization from IteratedOperation to ArithmeticEvaluation is replaced by
constituent membership. IteratedOperation keeps its identifier, definition and progression
relation; it is not merged into Iteration. ArithmeticEvaluation keeps its Arithmetic parent
and its integration relation to ArithmeticExpression. Integration does not make
ArithmeticExpression a constituent of ArithmeticEvaluation.

## Compatibility and adoption

ArithmeticEvaluation has exactly three constituent children and no specializing children.
Each constituent is a leaf. Both syntax topics retain their composition path to FormalMathematics
and gain a composition path to Arithmetic. The complete paths satisfy
[ONT-S4](../structure.md#ont-s4--composition-may-lead-into-specialization) and
[ONT-S5](../structure.md#ont-s5--review-the-entire-affected-structure).

Under [ONT-E7](../content-evidence.md#ont-e7--label-observable-descriptors-not-organizational-nodes),
ArithmeticEvaluation becomes organizational and ineligible for direct annotations. The three
constituents remain eligible. Structural navigation from IteratedOperation still reaches the
organizer and Arithmetic, but specialization no longer entails an ArithmeticEvaluation capability.
No identifier is removed, and no constraint or progression relation changes.

The pre-change inspection found no direct ArithmeticEvaluation reference annotations in the
available dataset targets, source selections or stored samples, and none in the inspected
classifier training/validation metadata. It did find allowed-vocabulary entries and historical
model predictions. This is evidence from inspected consumers, not a guarantee about all uses.
Detailed annotation evidence and application implementation belong in their owning repositories.

Consumers adopting v0.36.0 should refresh eligibility and structural closures, update
closed label vocabularies, and verify any matching or scoring that used the removed specialization.
Existing IteratedOperation annotations need not be renamed or dropped. Historical predictions
remain interpreted under the ontology version that produced them; they are not silently rewritten.

Domain-based coverage comparisons must be rerun after adoption because GroupingSymbol and
OrderOfOperations gain Arithmetic ancestry. This source change does not implement a dataset
activation policy or establish that a task's numeric lenses are complete.

## Verification

The generated-client numeric-structure regression checks exact constituent membership,
organizational eligibility, preserved child eligibility, both syntax-parent paths, and removal
of specialization entailment. It also checks that general and symbolic expression families do
not gain Arithmetic membership and that integration remains distinct from structural ancestry.
The full Docker gate builds both clients and verifies ontology rules, documentation and packages
under [ONT-W3](../change-review.md#ont-w3--verify-and-report-the-actual-change).
