# Developer Setup & Repository Documentation

This document provides developer guidelines for setting up, building, and contributing to the **EduGraph Ontology** repository. 

For ontology authoring and review, use the [development references](docs/README.md).
They provide focused rules, examples, and checklists for humans and agents. This document covers
the repository tooling and generated APIs.

---

## 1. Project Overview & Editing Methods

This repository contains the source definitions of the EduGraph core ontology, along with code generators to translate the ontology into client libraries.

### 1.1 Mapped Editing Workflows

The [EduGraph Editor](https://edugraph-editor.web.app) is the recommended workflow for authoring
and reviewing ontology changes. It is built specifically for EduGraph and brings together:

- Visual editing and navigation of Areas, Abilities, Scopes, and their relations.
- Project-specific validation of ontology changes using the shared library's rules.
- Optional AI assistance for proposing edits and reviewing ontology work.
- Integrated GitHub issue tracking, branch operations, and draft pull requests.

This keeps edits, checks, and the issues motivating them in one workflow. Follow the
[ontology references](docs/README.md) for authoring decisions and
[change review](docs/change-review.md) for semantic review; automated validation covers the
checks described in [verification scope](#66-verification-scope).

[Protégé](https://protege.stanford.edu/) remains a compatible desktop option for editing,
exploring, and querying the OWL/RDF ontology. The supplied [catalog-v001.xml](catalog-v001.xml)
supports local ontology resolution. Project-specific validation still uses the
[Docker build](#43-compiling-via-docker).

In either workflow, commit the authored Turtle (`.ttl`) sources. RDF/XML and client packages
are generated outputs; regenerate them with the build rather than editing them directly.

---

## 2. Directory Structure

- **[docs/](docs/README.md)**: Ontology authoring rules, review workflow, annotation and model guidance, and consolidation tracking.
- **[.github/workflows/release.yml](.github/workflows/release.yml)**: GitHub Action workflow executing automated compilation, versioning, and publishing of releases.
- **[src/ontology/generate-ts.py](src/ontology/generate-ts.py)**: Python script utilizing `owlready2` to parse the compiled XML/RDF file and generate TypeScript enums.
- **[src/ontology/generate-py.py](src/ontology/generate-py.py)**: Python assembler generating typed enums from the shared authored JSON snapshot and copying maintained runtime modules.
- **[libraries/typescript/](libraries/typescript/)**: Mapped package configuration for compiling the generated TypeScript into common distribution formats.
- **[libraries/python/](libraries/python/)**: Mapped package configuration for packaging the generated Python enums into wheel and source distribution formats.
- **[core-schema.ttl](core-schema.ttl)**: Core RDF schema defining OWL classes, structural properties, and progression properties.
- **[core-abilities.ttl](core-abilities.ttl)**: Individuals belonging to the `Ability` class.
- **[core-areas-math.ttl](core-areas-math.ttl)**: Individuals belonging to the `Area` class (Math taxonomy).
- **[core-scopes-math.ttl](core-scopes-math.ttl)**: Individuals belonging to the `Scope` class (Math taxonomy).
- **`dist/`**: Generated build outputs, including `core-ontology-math.rdf`, client packages,
  and the shared authored snapshot. The Turtle files above are the ontology sources.
- **[catalog-v001.xml](catalog-v001.xml)**: XML Catalog mapping the online namespace to local Turtle files for Protégé.
- **[Dockerfile](Dockerfile)**: Multi-stage build definition wrapping the compilers and code generator.
- **[pyproject.toml](pyproject.toml)** & **[uv.lock](uv.lock)**: Python project dependencies and locking definitions managed by the `uv` tool.

---

## 3. Build & Generation Pipeline

The generation of final ontology artifacts (XML/RDF files and compiled TypeScript definitions) is encapsulated in a multi-stage Docker build pipeline:

```mermaid
graph TD
    TTL[Turtle Source Files] -->|riot compiler| RDF[core-ontology-math.rdf]
    RDF -->|generate-ts.py| TS[TS Enums]
    TS -->|tsc compiler| JS[Compiled TS/JS Packages]
    TTL -->|generate-snapshot.ts| JSON[Shared authored snapshot]
    JSON -->|generate-py.py| PY[Python modules and enums]
    PY -->|uv build| WHL[Compiled Python Packages]
```

1. **Stage 1 (`ontology-formats`)**:
   - Downloads Apache Jena (v5.6.0).
   - Merges and compiles the source Turtle (`.ttl`) files into a single XML/RDF file using
     Apache Jena `riot`. This command runs inside the stage's `/opt/app` working directory;
     the final export writes the generated RDF to `dist/core-ontology-math.rdf` on the host.
     ```bash
     riot --output=RDF/XML core-schema.ttl core-abilities.ttl core-areas-math.ttl core-scopes-math.ttl > core-ontology-math.rdf
     ```
2. **Stage 2 (`python-code-gen`)**:
   - Sets up Python 3.13 via `astral-sh/uv`.
   - Copies the freshly generated RDF from `ontology-formats` and extracts TypeScript enums
     with explicit container paths:
     ```bash
     uv run src/ontology/generate-ts.py --ontology /core-ontology-math.rdf --output /dist/typescript
     ```
     TypeScript relation helpers are maintained adapters over the shared core; a separate
     bootstrap step generates its bundled snapshot from authored Turtle.
3. **Stage 3 (`typescript-compiler`)**:
   - Installs node dependencies, compiles the generated TypeScript with `tsc`, runs the client
     relation tests, validates the ontology source rules, and checks documentation references.
4. **Stage 4 (`python-builder`)**:
   - Assembles maintained Python modules and enums from the shared authored JSON snapshot, maps `PACKAGE_VERSION` to PEP 440, runs strict typing/lint, conformance and client tests, and builds/verifies wheel and sdist consumers. The optional parser is included in test environments; core runtime dependencies remain empty.
5. **Stage 5 (`export`)**:
   - Exports the Turtle files, generated RDF, shared snapshot, and TypeScript/Python distribution
     files to the host's `dist/` directory.

---

## 4. Local Development

### 4.1 Prerequisites
Ensure you have the following installed:
- Python (~=3.13.0) and [astral-sh/uv](https://github.com/astral-sh/uv)
- Docker Desktop (if building the full pipeline locally)
- Node.js (for compiling/testing TS libraries locally without Docker)

### 4.2 Local Generator Development

For ordinary generated outputs, use the [Docker build](#43-compiling-via-docker). To work on
generator scripts, first prepare fresh input artifacts and Python dependencies from the
repository root:

```powershell
docker build . --output dist
uv sync
```

After editing a generator, rerun the appropriate command against those build outputs:

```powershell
# Generate TypeScript sources from the exported RDF
uv run src/ontology/generate-ts.py --ontology dist/core-ontology-math.rdf --output dist/typescript

# Assemble Python sources from the exported shared JSON snapshot
uv run src/ontology/generate-py.py --snapshot dist/typescript/snapshot.json
```

The TypeScript generator defaults to the repository's `dist/core-ontology-math.rdf` input and
`dist/typescript` output, independently of the working directory; both flags can be omitted
to use those defaults. The explicit relative paths above assume the repository root.
The Python assembler defaults to `dist/typescript/snapshot.json` and writes to `dist/python`.
Manual reruns regenerate source outputs. Compilation, packaging, and full validation use the
Docker workflow below.

### 4.3 Compiling via Docker
To run the full compilation pipeline and output the generated distribution files to your local `dist/` directory:
```powershell
docker build . --output dist
```

This is the authoritative local gate. It includes the TypeScript ontology validators and the
mechanical documentation checks described in
[verification scope](#66-verification-scope). The same validation functions
are exported by `edugraph-ts` for editor integration.

---

## 5. CI/CD & Release Workflow

The automated build and publish pipeline is defined in [.github/workflows/release.yml](.github/workflows/release.yml).

### 5.1 Trigger Rules
- **Releases:** Triggered on Git tags matching `v*.*.*`. The package version is set to the exact tag value (e.g., `1.0.0`).
- **Previews:** Triggered on any push to the `main` branch. The version uses the latest reachable stable ontology tag, the number of commits since that tag, and the SHA: `0.26.0-pre.2.ab12cd34ef56`, for example. Python uses the equivalent `0.26.0.dev2+gab12cd34ef56`. The preview release name/tag and both packages share that ontology version base. Development versions sort before the corresponding official release; install previews explicitly.

### 5.2 Release Assets
The release job uploads the following files as assets to the Github Release:
- **Ontology Files**: `core-schema.ttl`, `core-abilities.ttl`, `core-areas-math.ttl`, `core-scopes-math.ttl`, and `core-ontology-math.rdf`.
- **TypeScript Package**: `edugraph-ts.tgz` (a tarball containing the compiled JS/TS client libraries).
- **Python Package**: A wheel and source distribution containing the generated Python client library.

### 5.3 Adopting ontology changes

Review the [release notes](docs/releases/) and
[annotation and model guidance](docs/annotations-and-models.md#interpreting-annotations-across-ontology-versions)
before upgrading consumers. Identifier, definition, relation, and labeling-eligibility changes
can affect stored annotations, generated-client keys, and model vocabularies. Brief accounts of
completed work are in [history](docs/history/README.md). The
[v0.32.0 dataset handover](https://github.com/christian-bick/edugraph-ontology/blob/v0.32.0/docs/releases/v0.32.0-dataset-adoption.md) specifies adoption from
v0.31.0; implementation and completion records belong in the consuming repository.

---

## 6. Client Libraries API & Relations Usage

Both the TypeScript and Python client libraries expose the structural, specialization, and progression relationships defined in the ontology.
Ontology validation is implemented only in the TypeScript library so the repository and ontology
editor can use the same rules. Python provides descriptor and relation queries over released or supplied snapshots.

### 6.1 TypeScript API Usage

Definition lookups in both clients return `rdfs:isDefinedBy` only. Descriptor examples are
authored in `rdfs:comment` under [ONT-D4](docs/descriptors.md#ont-d4--define-the-educational-meaning-and-its-boundaries).
The [working-plan archive](docs/history/2026-10-working-plan-archive.md#ontology-boundaries-still-unresolved-at-archival)
records the incomplete example-only comment audit. The
[shared snapshot APIs](#67-shared-snapshot-apis-and-package-verification) retain those assertions:
use `context.authoredAssertions(iri)` in TypeScript or `context.authored_assertions(iri)` in
Python and select the literal assertions whose predicate is
`http://www.w3.org/2000/01/rdf-schema#comment`. There is no dedicated comment convenience accessor.
Turtle and RDF releases also retain both annotations. For the combined display string, use
the [involvement statement helpers](#68-combined-descriptor-statements), which read the
definition and comment together. Follow
[the text composition guidance](docs/annotations-and-models.md#constructing-statements-from-descriptor-text)
instead of assuming a definition contains examples.

```typescript
import { Area, Scope, relations, specializesTransitive, structuresTransitive, expands, definition } from "edugraph-ts";

// 1. Direct definition lookup (JSDoc also pops up on Area.AbsoluteNumberMagnitude in IDE)
const def1 = definition(Area.AbsoluteNumberMagnitude);
// def1 is: "The nonnegative magnitude of a rational number independently of its sign..."
const def2 = relations(Area.AbsoluteNumberMagnitude).definition; // Also accessible on the relations object

// 2. Direct relations lookup
const squareRelations = relations(Area.Square);
const isRectangle = squareRelations.specializes?.includes(Area.Rectangle); // true

// 3. Direct helper functions
const signExpands = expands(Area.SignNotation); // [Area.AbsoluteNumberMagnitude, Area.Zero]

// 4. Transitive helper functions (BFS closure traversal)
// Specialization inheritance only: Square -> Rectangle -> Parallelogram -> Quadrilateral -> Polygon
const inheritedCapabilities = specializesTransitive(Area.Square);
const includesPolygon = inheritedCapabilities.includes(Area.Polygon); // true

// Combined structural navigation: MeterScale -> MetricDistanceScale -> DistanceAbstraction
const structuralContext = structuresTransitive(Scope.MeterScale);
const includesDistance = structuralContext.includes(Scope.DistanceAbstraction); // true
```

### 6.2 Python API Usage

The Python library follows standard PEP 8 snake_case naming conventions for relationship helper functions.

```python
from edugraph import Area, Scope, relations, specializes_transitive, structures_transitive, expands, definition

# 1. Direct definition lookup (PEP 258 docstring also displays on Area.AbsoluteNumberMagnitude in IDE)
# Property access on enum member
def1 = Area.AbsoluteNumberMagnitude.definition
# def1 is: "The nonnegative magnitude of a rational number independently of its sign..."

# Helper function access
def2 = definition(Area.AbsoluteNumberMagnitude)

# 2. Direct relations lookup
square_relations = relations(Area.Square)
# square_relations is a TypedDict matching:
# {"definition": "...", "specializes": [...], "structures": [...]}
is_rectangle = Area.Rectangle in square_relations.get("specializes", [])  # True

# 3. Direct helper functions
sign_expands = expands(Area.SignNotation)  # [Area.AbsoluteNumberMagnitude, Area.Zero]

# 4. Transitive helper functions (BFS closure traversal)
# Specialization inheritance only
inherited_capabilities = specializes_transitive(Area.Square)
includes_polygon = Area.Polygon in inherited_capabilities  # True

# Combined structural navigation
structural_context = structures_transitive(Scope.MeterScale)
includes_distance = Scope.DistanceAbstraction in structural_context  # True
```

### 6.3 Relation Properties Mapping Reference

The following relation properties are supported:

| RDF Object Property | TS Direct Helper | TS Transitive Helper | Python Direct Helper | Python Transitive Helper | Description |
|---|---|---|---|---|---|
| `structures` | `structures` | `structuresTransitive` | `structures` | `structures_transitive` | Combined structural parent relationship |
| `structuredBy` | `structuredBy` | `structuredByTransitive` | `structured_by` | `structured_by_transitive` | Inverse combined structural relationship |
| `partOf` | `partOf` | `partOfTransitive` | `part_of` | `part_of_transitive` | Non-inheriting constituent-to-whole relationship |
| `hasPart` | `hasPart` | `hasPartTransitive` | `has_part` | `has_part_transitive` | Inverse whole-to-constituent relationship |
| `specializes` | `specializes` | `specializesTransitive` | `specializes` | `specializes_transitive` | Inheriting narrower-to-broader relationship |
| `specializedBy` | `specializedBy` | `specializedByTransitive` | `specialized_by` | `specialized_by_transitive` | Inverse broader-to-narrower relationship |
| `expands` | `expands` | `expandsTransitive` | `expands` | `expands_transitive` | Progression expansion relationship |
| `expandedBy` | `expandedBy` | `expandedByTransitive` | `expanded_by` | `expanded_by_transitive` | Progression expanded relationship |
| `integrates` | `integrates` | `integratesTransitive` | `integrates` | `integrates_transitive` | Progression composition relationship |
| `integratedBy` | `integratedBy` | `integratedByTransitive` | `integrated_by` | `integrated_by_transitive` | Progression integrated relationship |
| `inverts` | `inverts` | `invertsTransitive` | `inverts` | `inverts_transitive` | Logical inverse relationship (subproperty of expands) |
| `invertedBy` | `invertedBy` | `invertedByTransitive` | `inverted_by` | `inverted_by_transitive` | Inverse of logical inverse (subproperty of expandedBy) |
| `translates` | `translates` | `translatesTransitive` | `translates` | `translates_transitive` | Logical visualization translation (subproperty of integrates) |
| `translatedBy` | `translatedBy` | `translatedByTransitive` | `translated_by` | `translated_by_transitive` | Inverse of logical translation (subproperty of integratedBy) |

### 6.4 Deduction Helpers: Constraint Expansion

Both libraries expose deduction helpers built on the `implies` and `contradicts` chains.
They compute label sets from the recorded constraint relations. They do not inspect content or
establish that every returned label is simultaneously true of it.

- **`deductCompatible(constraints)`** (Python: `deduct_compatible`) — the containment operator. Expands the supplied constraints and filters candidate labels using their recorded contradiction relations. Numeric ranges follow the descriptor-level convention in [ONT-R2](docs/relations.md#ont-r2--interpret-constraints-at-the-descriptor-level), rather than exact interval satisfiability. For example, the recorded relations produce this set for two numeric constraints:

  ```typescript
  deductCompatible([Scope.NumbersLargerZero, Scope.NumbersSmaller20])
  // Contains: NumbersLargerZero, NumbersLarger5, NumbersLarger10,
  //           NumbersSmaller5, NumbersSmaller10, NumbersSmaller20
  ```

- **`deductAdmitting(boundaries)`** (Python: `deduct_admitting`) — the reachability operator. Returns each boundary label, every label implying it, and the weakenings of its recorded contradiction partners. For numeric ranges this supports excluding ranges that admit values beyond a supported boundary; a shared endpoint does not remove the exclusion. Boundaries compose disjunctively (more boundaries → larger set). For example, expanding the `NumbersLarger10` boundary gives:

  ```typescript
  deductAdmitting([Scope.NumbersLarger10])
  // → [NumbersLarger10 … NumbersLarger1000000, NumbersSmaller20 … NumbersSmaller1000000]
  // Not returned: NumbersSmaller10 (declared contradiction), NumbersLargerZero (pure lower bound)
  ```

  Multiple boundaries can be supplied in one call: `deductAdmitting([Scope.NumbersLarger100, Scope.NumbersSmaller10])`.

For an upper boundary such as `NumbersLarger10`, `deductAdmitting` does not return the pure
lower-bound label `NumbersLargerZero`. This helper follows recorded implication and contradiction
paths; it is not a general numerical solver. Interpret its results against the definitions and
relations, including the inclusive-range example in
[ONT-R2](docs/relations.md#ont-r2--interpret-constraints-at-the-descriptor-level).

#### Recorded incompatibility

The libraries also expose a check for incompatibility under the recorded relations:

- **`incompatible(a, b)`** (Python: `incompatible`) — returns `true` when some label in `a`'s `implies` closure contradicts some label in `b`'s `implies` closure, including each input label itself. This composition detects indirect exclusions that `contradictsTransitive` alone misses: `NumbersSmaller10` implies `NumbersSmaller100`, which contradicts `NumbersLarger100`. Prefer `incompatible` when checking recorded incompatibility through implications.

For example, `incompatible(NumbersSmaller10, NumbersLarger10)` is `true`, and
`deductCompatible([NumbersSmaller10, NumbersLarger10])` is empty. These results retain the
declared conflict between the ranges; they do not make magnitude 10 invalid under either
individual label or assert that their mathematical intersection is empty.

Internally, `deductCompatible` detects bound-like constraints from contradiction edges in their
implication family. It expands those constraints through `impliedBy`, and contradiction-free
constraints through `implies`. `deductAdmitting` follows `impliedBy` from each boundary and
`implies` from its contradiction partners. Neither helper parses label names, definitions, or
generated content to decide endpoint membership.


### 6.5 Traversal and inference boundaries

The generated relation maps expose direct recorded edges, inverse access, and supported
superproperty expansions. In particular, `partOf` and `specializes` contribute to `structures`,
and their inverses contribute to `structuredBy`. The transitive helpers use breadth-first
traversal of one selected relation map.

- Use `specializesTransitive` / `specializes_transitive` to find broader capabilities.
  An equal label also satisfies itself; applications must handle equality explicitly.
- Use `partOfTransitive` / `part_of_transitive` for composition alone.
- Use `structuresTransitive` / `structures_transitive` for navigation across both kinds of edge.
  It is unsuitable for capability substitution.
- Progression helpers follow their named maps. They do not propagate progression across structural
  ancestry or lift descriptor relations onto competency descriptions through `involves`.

The Turtle schema declares inverses and subproperties, but not OWL transitivity or generic
property chains implementing capability or progression inheritance. A helper named
`...Transitive` reports reachable nodes; whether that path entails a particular semantic claim
depends on the relation and application rule. When a client reads a broader descriptor's
progression relationships through a specialization path, the broader descriptor remains their
source. See
[the inference rules](docs/relations.md#ont-r4--state-the-inference-rule-separately).

### 6.6 Verification scope

The Docker build compiles both clients, runs their focused relation tests, validates the agreed
ontology source rules, and checks mechanical documentation integrity. Run it after changes using
section 4.3. These checks do not judge definitions, the educational meaning of a relation, or the
truth of scholarly claims. Use [change review](docs/change-review.md#ont-w3--verify-and-report-the-actual-change)
for that semantic review. The [working-plan archive](docs/history/2026-10-working-plan-archive.md#ontology-boundaries-still-unresolved-at-archival)
records definition and inference decisions that remained unresolved when the plans were removed.

The current automated coverage is:

| Check | Enforced boundary |
| --- | --- |
| O1 | Existing Turtle parsing, generation, and compilation provide source-integrity checks; there is no separate descriptor-quality validator. |
| O2 | The declared relation schema matches the inverse and subproperty contracts. |
| O3 | Authored descriptors use primary properties, with at most one relation per family and directed pair. |
| O4–O6 | Structural graphs are acyclic, composition precedes specialization, and parents have uniform child roles. |
| O7 | Consumer helpers report label eligibility from the complete constituent-child set; ineligible organizers do not fail ontology validation. |
| O8 | The combined progression graph is acyclic. Coverage, relation choice and the checks under ONT-R7 through ONT-R10 still require review. |
| O9 | Focused client and package regressions check generated identifiers, definitions, relations, and supported APIs. |
| O10 | Documentation checks cover local links, anchors, rule references, and documented descriptor/relation examples. |

Reviewers check [alternate paths](docs/relations.md#ont-r7--represent-indirect-progression-through-paths),
[composition](docs/relations.md#ont-r8--keep-composition-separate-from-progression),
[specialization](docs/relations.md#ont-r9--assess-progression-within-specialization-families)
and [endpoint eligibility](docs/relations.md#ont-r10--exclude-organizational-nodes-from-progression).
The O7 helpers expose the constituent-child test used by ONT-R10. They do not filter stored
progression relationships or enforce that rule.

The [validator contracts](libraries/typescript/ValidationRules.ts) define the source-check
identifiers and diagnostic fields. Definitions, conceptual placement, content evidence,
[expansion precedence](docs/relations.md#ont-r6--prefer-conceptual-expansion-over-strategy-integration),
and future inference semantics still require review. Outstanding performance evidence and conditions
for any incremental validation are preserved in the
[validation archive](docs/history/2026-10-working-plan-archive.md#validation-and-consumer-work).


### 6.7 Shared snapshot APIs and package verification

The TypeScript package exposes `edugraph-ts/core`, `edugraph-ts/rdf`, and
`edugraph-ts/generated`. See the [package API guide](libraries/typescript/README.md#6-supplied-snapshots-and-portable-imports)
for supplied snapshots, query semantics, explicit assessments, and compatibility adapters.
The root import remains available. Python provides typed snapshot queries, optional RDF parsing, and bundled compatibility helpers.
See the [Python API guide](libraries/python/README.md#4-typed-snapshot-queries);
ontology validation remains TypeScript-only.

The Docker build compiles the parser-independent core separately, bootstraps the authored
TypeScript snapshot, builds both clients, and runs their tests. It then copies original rule
and supporting documents into `references/`, creates an npm tarball, and tests that artifact's
public exports, declarations, parser-free core import, browser bundles, and document links.
The release workflow also uses `npm pack` so the tested inclusion rules govern released assets.

Snapshot generation checks each emitted record against `OntologyStatement` and widens its
inferred type before assembling the array. This avoids TypeScript's union-complexity limit as
the ontology grows, while preserving record validation, data, order, and the public array type.

Browser checks bundle the actual core and parser exports and execute them in a sandbox providing
browser globals without Node filesystem/process access. They are focused integration smoke tests,
not a complete browser or editor test suite. The editor's model projection and serializer remain
in its repository; its reviewed parser boundary uses N3 terms and deliberately filters inverse
predicates from the editable model. The shared parser retains those assertions for validation.

The [working-plan archive](docs/history/2026-10-working-plan-archive.md#validation-and-consumer-work)
records unfinished consumer integration and performance evidence. Full validation remains the
default; no delta-validation or mutable editor-state API is introduced.

### 6.8 Combined descriptor statements

Use `involvementStatement(descriptor, options?)` in TypeScript or
`involvement_statement(descriptor, **options)` in Python. Both are exported from the package
root and the `generated` entry point. Supplied snapshots offer the same operation through
`context.involvementStatement(iri, options?)` and `context.involvement_statement(iri, **options)`.

```typescript
import { Scope, involvementStatement } from "edugraph-ts";

const text = involvementStatement(Scope.IntegerNumbers);
const shortText = involvementStatement(Scope.IntegerNumbers, { includeComment: false });
```

```python
from edugraph import Scope, involvement_statement

text = involvement_statement(Scope.IntegerNumbers)
short_text = involvement_statement(Scope.IntegerNumbers, include_comment=False)
```

The default result for `IntegerNumbers` is the single-line string:

```text
Involves Integer Numbers: Numbers with no fractional part, whether negative, zero, or positive. For example: -3, 0, 1, 10, and 1345. The value 2 remains an integer when written as 2.0.
```

| TypeScript option | Python keyword | Default and meaning |
| --- | --- | --- |
| `label` | `label` | Use the authored `rdfs:label`, otherwise split the IRI local name at CamelCase, acronym, digit, underscore, and hyphen boundaries. An explicit label overrides both. |
| `includeComment` | `include_comment` | `true` / `True`; omit the comment and its introduction when false. |
| `commentPrefix` | `comment_prefix` | `"For example:"`; set `""` to omit the marker, or supply another introduction. Descriptor comments follow [ONT-D4](docs/descriptors.md#ont-d4--define-the-educational-meaning-and-its-boundaries). |

Missing or whitespace-only comments produce no introduction. Presentation whitespace is
collapsed, and a full stop is added to a definition or comment without terminal sentence
punctuation. Formulas and letter case are retained. Definition lookup and the authored RDF
remain unchanged.

Each annotation uses its lexically first nonempty normalized literal, ordered consistently
across both libraries. This deterministic choice is not language negotiation. Supply an
appropriate snapshot and label for multilingual use. Unknown descriptors and missing
definitions raise errors; an explicitly empty label also raises an error. Python uses
`UnknownDescriptorError` for unknown descriptors and `ValueError` for other invalid text;
TypeScript throws `Error`.

The default introduction reproduces the example format. Comments can also contain supporting
explanation, so consumers should choose `commentPrefix` / `comment_prefix` for their content.
The helper formats a descriptor; it does not establish content evidence, labeling eligibility,
or a competency's involvement assertion. See
[the text guidance](docs/annotations-and-models.md#constructing-statements-from-descriptor-text).
