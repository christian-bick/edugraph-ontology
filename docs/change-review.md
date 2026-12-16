# Reviewing ontology changes

Use this workflow for a proposed descriptor, definition, relation, or schema change.
It applies equally to a person editing Turtle and an agent using the ontology editor.

## ONT-W1 — Establish the meaning before editing

Read [README.md](../README.md), the relevant references in [this index](README.md), and the
affected source definitions. Check the working diff so existing edits remain intact.

Start with a concrete example and a nearby counterexample. State what the proposed distinction
adds, why the existing descriptors cannot express it, and what evidence would identify it.
Then choose the dimension and family placement using ONT-D1 through ONT-D5.

Applying descriptors to content can reveal a missing distinction. Describe that distinction in
educational terms before changing the ontology. A convenient software grouping is not a reason
to redefine a knowledge Area as a Scope.

## ONT-W2 — Review definitions, relations, and effects together

Review in this order:

1. **Meaning:** Read the concept with its neighbors. Check the defining boundary and examples.
2. **Structure:** Classify each affected edge and check all resulting paths under ONT-S1 through
   ONT-S5. Inspect incoming references as well as outgoing ones.
3. **Other relations:** Check logical constraints and direct progression assertions separately
   under ONT-R1 through ONT-R10. For progression, inspect both endpoints' complete structural
   child sets under [ONT-R10](relations.md#ont-r10--exclude-organizational-nodes-from-progression).
   For each eligible pair, record both the domain argument and what a learner develops or learns
   to use under [ONT-R3](relations.md#ont-r3--state-the-conceptual-progression-precisely).
   Reject the candidate if either criterion is unsupported. Apply conceptual-expansion precedence under
   [ONT-R6](relations.md#ont-r6--prefer-conceptual-expansion-over-strategy-integration).
   Inspect alternative progression paths and avoid duplicating indirect relationships under
   [ONT-R7](relations.md#ont-r7--represent-indirect-progression-through-paths). Record unresolved
   mixed-path or subproperty cases and verify covering paths after the entire proposed change.
   Name the closest existing alternative or intermediate concept considered, even when no
   covering path is currently authored. Explain why the proposed edge is immediate. A valid
   example and the absence of a path do not alone establish that account.
   Check the combined progression graph for cycles under
   [ONT-R3](relations.md#ont-r3--state-the-conceptual-progression-precisely).
   Check composition/progression overlap under
   [ONT-R8](relations.md#ont-r8--keep-composition-separate-from-progression), assess specialization
   coexistence under [ONT-R9](relations.md#ont-r9--assess-progression-within-specialization-families),
   and apply the inference boundary under [ONT-R4](relations.md#ont-r4--state-the-inference-rule-separately).
   Check for extra progression edges or apparent redundancies introduced by structural traversal.
4. **Content evidence:** Check labeling eligibility and apply the descriptor to contrasting
   content examples under ONT-E1 through ONT-E7. A definition must work beyond the single example
   that motivated it.
5. **Effects on annotations and models:** Identify changes to identifiers, definitions, dimensions,
   structural ancestry, specialization ancestry, and constraints. Review their implications using
   [annotations and models](annotations-and-models.md).

When a content example does not support its annotation, locate the cause. The definition,
annotation, interpretation of the content, or classifier can each be wrong. Changing a definition
merely to agree with a model prediction is not sufficient justification.

Record unresolved choices in a scoped tracking document, with evidence and the decision still
needed. A documented limitation is not permission to introduce an exception into new work.

Adding a descriptor's first constituent child is a change to labeling eligibility under
[ONT-E7](content-evidence.md#ont-e7--label-observable-descriptors-not-organizational-nodes)
and to progression eligibility under
[ONT-R10](relations.md#ont-r10--exclude-organizational-nodes-from-progression).
Review existing direct uses and every incoming and outgoing progression relation.
If the descriptor still represents an observable concept, consider a separate organizational
parent or a correction grounded in meaning. Do not change `partOf` to `specializes` merely
to preserve eligibility.

## ONT-W3 — Verify and report the actual change

Edit authored sources and instructions. RDF exports and client packages are generated artifacts;
use the workflow in [DOCS.md](../DOCS.md#43-compiling-via-docker) rather than editing them by hand.

| Change | Appropriate verification |
| --- | --- |
| Documentation only | Review wording, local links, rule IDs, example names, and consistency with the source. |
| Descriptor or relation source | Review the affected graph and examples; run the supplied Docker build and client tests. |
| Schema or code generation | Inspect the resulting RDF and both generated clients; run the Docker build and relevant client tests. |
| Annotation or model update | Compare affected annotations, predictions, or learned relationships under the stated evaluation method. |

The Docker gate runs focused generated-client tests and the agreed mechanical ontology and
documentation checks. It does not prove that every definition or relation is semantically correct.
The [verification scope](../DOCS.md#66-verification-scope) states the automated boundary;
report which checks ran and which meanings were reviewed.

For a behavior change, report the identifiers and relations changed, the reason, the evidence,
the validation performed, and any annotation or model review still required. Link to the exact rules
rather than copying them into reviews or agent instructions.

## Audit

- [ ] **ONT-W1:** The proposal has an example, counterexample, and justified distinction; existing edits are preserved.
- [ ] **ONT-W2:** Review covers definitions, incoming and outgoing edges, complete paths, the closest alternatives and effects on annotations and models. Progression endpoints meet ONT-R10 and candidates meet both ONT-R3 criteria.
- [ ] **ONT-W3:** Verification matches the changed artifact, and the report distinguishes checks from remaining work.
