import { deepStrictEqual, ok, strictEqual } from "node:assert";
import { OntologyContext, RELATION_IRIS as relation } from "./OntologyContext";

/** Shared by generated-client tests and focused checks of authored source snapshots. */
export function assertNumericStructure(context: OntologyContext): void {
  const iri = (name: string) => `http://edugraph.io/edu/${name}`;
  const within = (child: string, parent: string) =>
    child === parent || context.traverse(child, relation.structures).includes(parent);
  const notation = iri("NumberNotation");
  ok(context.related(notation, relation.partOf, "authored").includes(iri("IntuitiveMathematics")));
  ok(context.related(notation, relation.specializes, "authored").includes(iri("MathematicalNotation")));
  for (const { iri: descriptor } of context.descriptors().filter(d => within(d.iri, notation))) {
    ok(within(descriptor, iri("IntuitiveMathematics")), "number notation keeps its intuitive placement");
    ok(within(descriptor, iri("FormalMathematics")), "number notation retains its formal ancestry");
    strictEqual(context.isLabelEligible(descriptor), true);
  }
  for (const name of ["MathematicalExpression", "FunctionNotation"]) {
    strictEqual(within(iri(name), iri("IntuitiveMathematics")), false,
      "the placement does not move unrelated formal concepts");
  }

  const root = iri("OperandDigitCount");
  strictEqual(context.isLabelEligible(root), false);
  const widthFamilies: string[] = [];
  for (const role of ["Dividend", "Divisor", "LargestOperand", "SmallestOperand"]) {
    const group = iri(`${role}DigitCount`);
    const single = iri(`SingleDigit${role}`);
    const multiple = iri(`MultipleDigit${role}`);
    widthFamilies.push(single, multiple);
    strictEqual(context.isLabelEligible(group), false, `${role} organizes width descriptors`);
    deepStrictEqual([...context.related(group, relation.hasPart)].sort(), [single, multiple].sort());
    strictEqual(context.related(group, relation.specializedBy).length, 0);
    ok(context.related(multiple, relation.expands).includes(single), "width progression is preserved");
    for (const width of [single, multiple]) {
      ok(context.related(width, relation.partOf, "authored").includes(group));
      strictEqual(context.isLabelEligible(width), true);
      strictEqual(context.traverse(width, relation.specializes).includes(group), false);
      ok(within(width, root));
    }
    const exact = iri(`TwoDigit${role}`);
    ok(context.related(exact, relation.specializes, "authored").includes(multiple));
    strictEqual(context.traverse(exact, relation.specializes).includes(group), false);
    strictEqual(context.isLabelEligible(exact), true);
  }
  const eligible = context.descriptors().map(d => d.iri).filter(d => context.isLabelEligible(d));
  const byRoot = eligible.filter(d => within(d, root)).sort();
  const byWidth = eligible.filter(d => widthFamilies.some(width => d === width ||
    context.traverse(d, relation.specializes).includes(width))).sort();
  deepStrictEqual(byRoot, byWidth, "the root selects actual widths and their specializations only");
}
