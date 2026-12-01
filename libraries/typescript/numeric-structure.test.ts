import { deepStrictEqual, ok, strictEqual } from "node:assert";
import { OntologyContext, RELATION_IRIS as relation } from "./OntologyContext";

/** Shared by generated-client tests and focused checks of authored source snapshots. */
export function assertNumericStructure(context: OntologyContext): void {
  const iri = (name: string) => `http://edugraph.io/edu/${name}`;
  const within = (child: string, parent: string) =>
    child === parent || context.traverse(child, relation.structures).includes(parent);
  const notation = iri("NumberNotation");
  const writing = iri("WritingNumbers");
  const writingTopics = ["DigitNotation", "NumberNameNotation", "IntegerNotation", "DecimalNotation", "FractionNotation"].map(iri).sort();
  ok(context.related(writing, relation.partOf, "authored").includes(iri("IntuitiveMathematics")));
  deepStrictEqual([...context.related(writing, relation.structuredBy)].sort(), writingTopics,
    "writing numbers organizes exactly the five agreed notation topics");
  deepStrictEqual([...context.related(writing, relation.hasPart)].sort(), writingTopics);
  strictEqual(context.isLabelEligible(writing), false, "writing numbers is an organizational Area");
  strictEqual(within(writing, notation), false, "the organizer does not specialize number notation");
  for (const topic of writingTopics) {
    ok(context.related(topic, relation.partOf, "authored").includes(writing));
    ok(context.related(topic, relation.specializes, "authored").includes(notation));
  }
  ok(context.related(notation, relation.specializes, "authored").includes(iri("MathematicalNotation")));
  const notationFamily = context.descriptors().filter(d => within(d.iri, notation)).map(d => d.iri);
  deepStrictEqual(notationFamily.filter(d => within(d, iri("IntuitiveMathematics"))).sort(), writingTopics,
    "only the five writing topics gain intuitive ancestry, not other number notations");
  for (const descriptor of notationFamily) {
    ok(within(descriptor, iri("FormalMathematics")), "number notation retains its formal ancestry");
    strictEqual(context.isLabelEligible(descriptor), true);
  }
  for (const name of ["DecimalNotation", "FractionNotation"]) {
    ok(context.related(iri(name), relation.expands, "authored").includes(iri("IntegerNotation")));
  }
  ok(context.related(iri("PercentageNotation"), relation.expands, "authored").includes(iri("DecimalNotation")));
  strictEqual(within(iri("PercentageNotation"), writing), false,
    "progression from decimal notation does not grant structural membership");
  for (const name of ["MathematicalExpression", "FunctionNotation"]) {
    strictEqual(within(iri(name), iri("IntuitiveMathematics")), false,
      "the placement does not move unrelated formal concepts");
  }

  const arithmeticExpression = iri("ArithmeticExpression");
  ok(context.related(arithmeticExpression, relation.partOf, "authored").includes(iri("Arithmetic")));
  ok(context.related(arithmeticExpression, relation.specializes, "authored").includes(iri("MathematicalExpression")));
  ok(within(arithmeticExpression, iri("FormalMathematics")), "arithmetic expressions retain their formal ancestry");
  strictEqual(context.isLabelEligible(arithmeticExpression), true);
  for (const name of ["MathematicalExpression", "AlgebraicExpression", "PiecewiseExpression", "ExpressionStructure"]) {
    strictEqual(within(iri(name), iri("Arithmetic")), false,
      "arithmetic expression placement does not move general or symbolic expression concepts");
  }

  const evaluation = iri("ArithmeticEvaluation");
  const iterated = iri("IteratedOperation");
  deepStrictEqual([...context.related(evaluation, relation.hasPart)], [],
    "arithmetic evaluation is restored as a capability, without constituent children");
  deepStrictEqual([...context.related(evaluation, relation.specializedBy)], [iterated]);
  strictEqual(context.isLabelEligible(evaluation), true);
  ok(context.related(evaluation, relation.partOf, "authored").includes(iri("Arithmetic")));
  ok(context.related(evaluation, relation.integrates, "authored").includes(arithmeticExpression));
  strictEqual(within(arithmeticExpression, evaluation), false,
    "integration does not create structural membership");
  ok(context.related(iterated, relation.specializes, "authored").includes(evaluation));
  strictEqual(context.related(iterated, relation.partOf, "authored").includes(evaluation), false);
  ok(context.traverse(iterated, relation.specializes).includes(evaluation));
  ok(within(iterated, iri("Arithmetic")));
  strictEqual(context.isLabelEligible(iterated), true);
  ok(context.related(iterated, relation.expands, "authored").includes(iri("ArithmeticOperations")));
  for (const name of ["GroupingSymbol", "OrderOfOperations", "Operand", "Factor", "Term"]) {
    const topic = iri(name);
    ok(context.related(topic, relation.partOf, "authored").includes(iri("ExpressionStructure")));
    ok(within(topic, iri("FormalMathematics")));
    strictEqual(within(topic, evaluation), false, "general syntax roles are not arithmetic evaluation constituents");
    strictEqual(within(topic, iri("Arithmetic")), false, "coverage policy does not broaden general syntax ancestry");
    strictEqual(context.isLabelEligible(topic), true);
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
