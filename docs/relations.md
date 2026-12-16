# Logical, progression, and composition relations

Use [structural relations](structure.md) for `partOf`, `specializes`, and their shared
parent. This reference covers the other relation families and what can be inferred from them.

## ONT-R1 — Declare specific relations and use their inverses

Assert the most specific relation that expresses the intended meaning. The schema declares
inverse properties and shared parent properties:

| Relation | Inverse | Parent property |
| --- | --- | --- |
| `implies` | `impliedBy` | `constrains` |
| `contradicts` | `contradictedBy` | `constrains` |
| `constrains` | `constrainedBy` | — |
| `expands` | `expandedBy` | — |
| `inverts` | `invertedBy` | `expands` |
| `integrates` | `integratedBy` | — |
| `translates` | `translatedBy` | `integrates` |
| `involves` | `involvedBy` | — |

Inverse subproperties follow the inverse parent: for example, `invertedBy` is a subproperty
of `expandedBy`. The structural family is listed in
[ONT-S3](structure.md#ont-s3--keep-structural-navigation-distinct-from-inheritance).

Apply two authoring rules to relation assertions in the descriptor Turtle files:

1. **Use only the primary relation.** Use the properties in the Relation column above and the
   Authored relation column of ONT-S3, never their secondary inverse properties. Write
   `Square specializes Rectangle`, not `Rectangle specializedBy Square`, even if the latter
   would be the only assertion. Inverse property definitions remain in the schema; reverse
   access is derived rather than authored.
2. **Use at most one relation per family for the same directed pair.** For `A` to `B`, choose
   at most one structural relation, one progression relation, and one logical constraint relation.
   Choose the most specific applicable property, without also asserting its parent or another
   property in that family.

| Family | Primary properties counted together |
| --- | --- |
| Structural | `structures`, `partOf`, `specializes` |
| Progression | `expands`, `inverts`, `integrates`, `translates` |
| Logical constraints | `constrains`, `implies`, `contradicts` |

For example, the hypothetical pair `A inverts B` and `A expands B` repeats a parent property.
The pair `A expands B` and `A integrates B` is also disallowed, although neither assertion
is derived from the other. Choose using the conceptual-expansion precedence in
[ONT-R6](#ont-r6--prefer-conceptual-expansion-over-strategy-integration).
The limit applies per family and directed pair. Composition and progression also obey the exclusion in
[ONT-R8](#ont-r8--keep-composition-separate-from-progression). Specialization may coexist
with progression under [ONT-R9](#ont-r9--assess-progression-within-specialization-families).
`involves` describes competency composition and falls outside these three families.

These rules check authored assertions, not schema definitions or generated inverse and parent
facts. An inverse property provides reverse access; it does not make a directed relation symmetric.
Progression is a family name here, not a declared `progresses` property; the constraint parent
property is named `constrains`.

## ONT-R2 — Interpret constraints at the descriptor level

Use `A implies B` when A logically guarantees B. Use `A contradicts B` when the requirements
represented by A and B conflict, wholly or partially. `constrains` groups these relations.
Describe the conflict at the level of the concepts; contradiction need not make every possible
instance mutually exclusive.

For example, `NumbersSmaller10` and `NumbersLarger10` describe opposing number ranges, with
absolute values at most 10 and at least 10 respectively. Both intentionally include magnitude 10:
educational progression commonly includes an endpoint in both adjacent ranges. Their recorded
contradiction expresses a partial conflict between the ranges themselves, not exclusion of the
shared boundary. Keep the inclusive definitions; the relation does not assert an empty
mathematical intersection.

A tighter upper bound can still imply a looser upper bound. Review definitions and boundary
examples together to explain a contradiction, rather than requiring strict inequalities or
separate endpoint labels. Different or overlapping ranges alone do not establish a contradiction;
the asserted relation must express an intended conflict.

These relations do not express teaching order or frequent co-occurrence.
Missing relations do not prove that two claims are incompatible.

When checking compatibility, consider implication before contradiction: a consequence of A can
contradict B even when A has no direct contradiction edge to B. Use the documented client
helpers in [DOCS.md](../DOCS.md#64-deduction-helpers-constraint-expansion) for their implemented behavior.
They honor recorded exclusions, including partial range conflicts, rather than computing exact
interval intersections.

## ONT-R3 — State the conceptual progression precisely

First check both progression endpoints under
[ONT-R10](#ont-r10--exclude-organizational-nodes-from-progression). Every assertion between
eligible endpoints must meet both criteria below.

1. **Mathematical or domain reasoning.** Use the definitions and a valid conceptual argument
   to justify the relationship, its direction and its specific predicate.
2. **Learner progression.** Explain what a learner who understands B develops in understanding A,
   or how B contributes a meaningful strategy or representation when working with A. Ground this
   account in a concrete example, including the conceptual step or strategy being learned.

Mathematical derivability or algebraic equivalence alone cannot establish a progression.
A convenient teaching order or intuitive association alone cannot establish a mathematically sound
relation. Apply both criteria to expansions,
inversions, integrations, and translations, including existing assertions under review.

| Relation | Authoring question | Example (authored unless marked illustrative) |
| --- | --- | --- |
| `expands` | How does understanding A extend or build on understanding B? | `Multiplication expands Addition` |
| `inverts` | Does that expansion reverse the underlying operation or concept? | `Subtraction inverts Addition` |
| `integrates` | With A's conceptual basis accounted for, does B supply a strategy for applying A? | Illustrative, not currently asserted: `PythagoreanTheorem integrates Exponentiation` |
| `translates` | Does that integration express a different representation or perspective? | `BaseTenBlocks translates Base10` |

Apply [ONT-R6](#ont-r6--prefer-conceptual-expansion-over-strategy-integration) before choosing
between the expansion and integration families. The examples remain subject to that review;
an assertion's presence is not evidence of its correctness.

Record both accounts before adding the edge. For `inverts` and `translates`,
record the intended direction; do not add both forward directions merely because the conceptual
connection can be understood either way.

The combined progression graph of `expands`, `inverts`, `integrates`, and `translates` must
be acyclic. This includes self-edges and cycles mixing different progression relations, not
just cycles within one relation. For example, the hypothetical pair `A expands B` and
`B integrates A` is invalid even though neither relation alone forms a cycle.

Normalize inverse assertions to their forward direction before checking: `B expandedBy A`
represents the same edge as `A expands B`, not a second edge back to A. Check progression
without treating structural relations or logical constraints as progression steps.
Specialization does not add progression edges under ONT-R4.

A progression edge does not prove that every task concerning A independently demonstrates B,
that a learner has mastered B, or that there is one correct teaching sequence.
Existing edges are subject to review, especially where a whole field is an endpoint.

## ONT-R4 — State the inference rule separately

Keep three operations distinguishable:

1. Reading recorded relations.
2. Deriving the inverses and superproperties declared by the schema.
3. Applying a rule that transfers a particular claim across a path.

For a broader concept claim, equality or a chain of `specializes` supports substitution.
A path through `partOf` or `structures` does not. Logical implications have their own
truth semantics and must not be silently treated as the same operation.

Progression is not automatically inherited through specialization. Given the hypothetical
assertions `A specializes B` and `B expands C`, do not derive `A expands C`. The same boundary
applies to `inverts`, `integrates`, and `translates`, to longer specialization chains, and to
substitution at the target. Composition through `partOf` supplies no such inference either.
Broader-meaning substitution does not transfer every educational relationship of the broader
concept to the narrower one.

For example, `LinearApproximation specializes TaylorPolynomialApproximation` and
`TaylorPolynomialApproximation expands LinearApproximation`. Inheriting the expansion would
make LinearApproximation expand itself. A first-order approximation uses the first derivative
even when higher-order terms in the general construction require additional derivatives.
Assess the two directions independently under
[ONT-R9](#ont-r9--assess-progression-within-specialization-families).

An inference rule's conditions and conclusions must be explicitly specified and determinable
from the ontology's recorded structure and relations. An unencoded judgment such as "inherit
only when the educational justification still holds" is not an executable inference condition.
Semantic review under ONT-R3 determines which assertions to author. Keep that judgment
separate from automatic inference.

Consumers may retrieve a specialization ancestor's progression relationships as context,
retaining that ancestor as their source. Such navigation does not create progression edges
for the specialization and must not be used to remove its authored edges as inherited duplicates.

The generated clients derive declared inverses and superproperties without specialization-based
progression inheritance, consistent with this rule. The schema contains no progression-inheritance
property chain. A helper's name ending in `Transitive` describes traversal; it does not prove
that every reachable concept can be added as a content annotation or establish learner mastery.

For authoring progression, [ONT-R7](#ont-r7--represent-indirect-progression-through-paths)
requires using the intervening links instead of repeating a relationship already covered by
a progression path. Structural navigation does not supply extra progression links for that
test. This authoring rule does not add annotation entailment or change the schema's implemented
OWL declarations.

## ONT-R5 — Compose competency descriptions with involves

Use `involves` to connect a competency entity with its descriptors. `involvedBy` is its
inverse. This composition is separate from placing a descriptor in a structural family.

The ontology leaves the composition open. It imposes no requirement to include an Area, a Scope,
or an Ability, and no minimum or maximum count. Applications define any completeness requirements
for their own records. Multiple descriptors in a description apply together.

For example, a description of calculating the perimeter of a rectangle using integers may involve
`Rectangle`, `PerimeterCalculation`, `IntegerNumbers`, and `ProcedureExecution`.
This is an illustrative combination, not a required shape for every description.

A description can also combine a general activity with the mathematical relations used in
that particular activity. For example, AngleCalculation and LawOfCosines can jointly describe
finding a triangle angle from its three side lengths. The chosen relation specifies the calculation
method; their pairing does not itself establish a progression relation between the descriptors.
Check labeling eligibility under ONT-E7. Apply ONT-D1 before proposing a separate
descriptor for such a combination.

Do not create a new core descriptor merely to name that combination. Nor does `involves`
automatically copy every relation of its descriptors onto the composed competency.
The current generated descriptor clients do not expose `involves` helpers; a consumer using
competency descriptions must handle those schema relations explicitly.

## ONT-R6 — Prefer conceptual expansion over strategy integration

For each directed pair A to B, assess conceptual development first. If understanding A extends
or builds on understanding B, use `expands`, or `inverts` when the more specific reversal meaning
applies. This takes precedence over `integrates` and `translates`, even when B also supplies a
way to solve problems involving A. A conceptual connection here means an explained development
of understanding, not association, co-occurrence, or a shared structural parent.

Use `integrates` only when A's conceptual basis is accounted for and B contributes a
strategy for applying A rather than explaining that conceptual development. Identify the other
concepts that account for A's development and the particular role B plays in the strategy.
The account must point to reviewed expansion relations or a justified foundation/no-expansion
decision. If those relations are missing, record and resolve the coverage gap; do not use
`integrates` to stand in for missing conceptual progression. Merely appearing in a formula or
being one possible calculation is insufficient to justify a reusable relation between concepts.

Distinguish a relation between concepts from combining an activity with the mathematical
content selected for a particular task. Frequent pairing, or a procedure that follows from
that selected content, does not by itself justify `integrates` or `expands` between the general
activity and the content family. The AngleCalculation/LawOfCosines example in
[ONT-R5](#ont-r5--compose-competency-descriptions-with-involves) is represented by selecting
both descriptors and assessing any progression separately. A strategy integration still
requires independent justification under ONT-R3.

For example, `Multiplication expands Addition` describes the conceptual step from addition to
equal groups and scaling. Repeated addition can also be a calculation strategy, but that reuse
does not make `integrates` the appropriate relation for this pair.

Record the conceptual increment or strategy, the intended direction, and a contrasting
example in the change review, addressing both criteria in
[ONT-R3](#ont-r3--state-the-conceptual-progression-precisely). Assess existing edges individually.
Neither a blanket conversion from `integrates` to `expands` nor the absence of an expansion
edge proves the right relation.
Structural ancestry and progression reachability do not establish a new direct assertion;
apply [ONT-R4](#ont-r4--state-the-inference-rule-separately). A defensible conceptual connection
alone is insufficient to justify a direct edge when that connection is already covered by an
intervening progression path. Apply [ONT-R7](#ont-r7--represent-indirect-progression-through-paths).

## ONT-R7 — Represent indirect progression through paths

Author the links that express the immediate conceptual development or strategy. Do not repeat
a progression already covered transitively by intervening progression links. For example, given
the hypothetical assertions `A expands B` and `B expands C`, leave the indirect A-to-C expansion
represented by that path instead of also asserting `A expands C`.

Review integration paths and mixed expansion/integration paths as well. Record the predicates
along the alternative path and explain which relationship it covers. Reachability alone
cannot justify a specific direct predicate.

When a direct conceptual progression conflicts with an alternate path containing integration,
such as the hypothetical assertions `A expands B`, `B integrates C`, and `A expands C`, treat
the competing accounts as a semantic conflict requiring extended review. Reassess the endpoint
and intermediate definitions, conceptual developments, and strategy roles before deciding which
assertions to retain or change. Review every involved edge, including a potentially misclassified
integration, and whether different senses or scopes explain the conflict. Neither the direct
edge nor the alternate path takes automatic priority. Preserve the specific meaning of `inverts`
and `translates` in that review; path reachability alone does not establish their meaning.

The competing paths raise a question of meaning. They do not by themselves establish an OWL
inconsistency or a cycle. After resolving the conflict, reassess which indirect relations
the corrected paths cover.

When a proposed connection feels conceptually distant, look for intervening concepts and links.
An existing path can explain the connection; an incomplete path identifies links to investigate.
Distance alone proves neither a missing edge nor a missing concept. Search the existing ontology
and justify each intervening step before proposing a new descriptor. An absent path does not
license a distant shortcut.

For each new or retained edge, inspect alternate progression paths with that edge excluded.
Record the covering path or the unresolved path question. After adding intermediate links,
revisit earlier assertions that may have become redundant. Review proposed removals together
because one removal can invalidate the path used to justify another. Only progression edges
count toward a covering path. Apply ONT-R8 to composition and ONT-R4 to inference.

## ONT-R8 — Keep composition separate from progression

Do not connect a constituent and its containing whole with a progression relation in either
direction. This applies to direct `partOf` relationships and ancestry consisting only of
`partOf` steps, and to all four primary progression predicates: `expands`, `inverts`,
`integrates`, and `translates`. Composition organizes the constituents of a whole; it does
not express a development of understanding between that whole and one of its constituents.

For example, `Line partOf OneDimensionalObjects` places a concept in an organizing field.
An expansion from that field to Line conflicts with this rule. Review both meanings before
deciding which assertion to change. Apply the same test to existing edges.
Mixed paths containing both composition and specialization require explicit review. The
shared `structures` relation alone does not identify which meaning establishes ancestry.

This exclusion does not apply merely because the endpoints are related by `specializes`.
Use ONT-R9 for that separate case.

## ONT-R9 — Assess progression within specialization families

Specialization preserves a broader meaning. It neither requires nor prohibits a progression
between the narrower and broader concepts, in either direction. Judge the progression
independently using both the mathematical/domain and learner accounts in ONT-R3.
The structural direction does not determine the progression direction.

Expansion can coexist with specialization in either direction.

- **Generalizing from a special case.** LinearApproximation specializes
  TaylorPolynomialApproximation, while TaylorPolynomialApproximation expands LinearApproximation.
  The learner develops a local linear model into a higher-degree polynomial model by matching
  additional derivatives. The broader concept builds on the narrower case.
- **Developing a specialized form.** Given `RightTriangle specializes Triangle`, a proposed
  expansion from RightTriangle to Triangle would need to explain what the right-angle
  condition adds to a learner's understanding. For example, the learner can now identify
  a hypotenuse opposite that angle. Merely recognizing a triangle does not establish that step.

Neither pattern makes expansion automatic.
Review integrations and translations under ONT-R6, inspect indirect paths under ONT-R7, and
keep broader-meaning substitution separate from progression under ONT-R4. Specialization
coexistence alone does not authorize deriving progression or deleting an otherwise justified
expansion.

## ONT-R10 — Exclude organizational nodes from progression

Organizational descriptors must not be the source or target of `expands`, `inverts`,
`integrates`, or `translates`. This applies to Areas, Scopes, and Abilities, including inverse
access to these relations. It applies whether or not the endpoints share structural ancestry;
the composition-pair exclusion in ONT-R8 alone is not sufficient.

Determine the role from the complete ontology's structural children, using the same criterion
as [ONT-E7](content-evidence.md#ont-e7--label-observable-descriptors-not-organizational-nodes):

| Structural children | Eligibility as a progression endpoint |
| --- | --- |
| None (a structural leaf) | Eligible for semantic assessment. |
| Only specialization children | Eligible for semantic assessment. |
| Constituent children only | Organizational; excluded. |
| Both constituent and specialization children | Invalid under ONT-S5. Resolve the structural conflict first. |

Inspect incoming `partOf` and `specializes` assertions and their inverses across the full
graph. For example, `Circle partOf CircularShapes` establishes a constituent child even
when the author omits the inverse `CircularShapes hasPart Circle`. The recorded structure
determines eligibility. Belonging to an organizational parent does not disqualify the child.

For example, OneDimensionalObjects organizes constituent Areas and is excluded as an endpoint
even for progression to an unrelated concept. Rectangle has specialization children and remains
eligible. Its individual progression relationships still require ONT-R3 and the other rules.
Structural eligibility establishes neither a progression relation nor a content annotation.

Exclude organizers from progression coverage gaps. They remain available for structural
navigation and summaries. A summary of constituents' relationships must preserve the
actual endpoints.

Review every existing incoming and outgoing progression when child roles change. If a node
appears to name an independently learnable concept but its children make it organizational,
review its definition and complete affected structure under ONT-S5. Do not keep an exception,
change child predicates merely to preserve an edge, or copy a removed organizational relation
to every child. Each resulting concept-level assertion needs its own review.

## Audit

- [ ] **ONT-R1:** Authored assertions use only primary properties, with at most one relation per family for each directed pair; every choice has a justified meaning and direction.
- [ ] **ONT-R2:** Implication follows the definitions; every contradiction has a justified conflict at the descriptor level, with any intentionally shared boundary cases explained.
- [ ] **ONT-R3:** Each progression relation has both a sound mathematical or domain argument and a concrete learner progression account; neither derivability nor teaching order alone qualifies. The combined progression graph has no self-edge or cycle, including mixed-relation cycles, after inverse normalization.
- [ ] **ONT-R4:** Inference conditions are explicit and computable from ontology structure and relations; progression is not transferred through specialization or composition, and ancestor context is not mistaken for a derived edge.
- [ ] **ONT-R5:** Competency composition remains open, conjunctive, and separate from structural organization.
- [ ] **ONT-R6:** Conceptual expansion takes precedence, with `inverts` retained where appropriate; each retained integration or translation identifies A's conceptual basis and B's distinct strategy or representation role.
- [ ] **ONT-R7:** Direct edges do not repeat progression already covered by intervening links; distant candidates and mixed or more-specific path questions are reviewed explicitly, and covering paths remain valid after the whole proposed batch.
- [ ] **ONT-R8:** Progression does not connect a constituent and its containing whole in either direction; pure composition ancestry is checked and mixed structural paths are reviewed explicitly.
- [ ] **ONT-R9:** Progression within a specialization family has its own mathematical/domain and learner account; neither existence nor direction is inferred from specialization alone.
- [ ] **ONT-R10:** Both endpoints of every progression are non-organizational in the complete structural graph; all incoming and outgoing edges affected by child-role changes are reviewed.
