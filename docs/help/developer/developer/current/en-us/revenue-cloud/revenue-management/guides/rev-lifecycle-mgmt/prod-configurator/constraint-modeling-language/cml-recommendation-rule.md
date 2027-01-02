---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82b36e6dd0431e66fc602a8988a07657877d87bc2cecac581497df87223c2a7b
title: Recommendation Rule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-recommendation-rule.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-recommendation-rule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bee0ac0a3e4214cc67a4dbc421440933cc5ae48fabd57b0c3e04530165dbfde
products:
  - Revenue Cloud
---

# Recommendation Rule

The recommend keyword is used within a Constraint Modeling Language (CML) rule to display suggestions for related products in the Product Configurator. The rule defines the condition under which a specific product type or relation should be suggested to the user.

You can recommend a type, a relation, or both in the same rule. The recommendation rule can be added inside a standalone product, a product bundle, or a virtual container.

Unlike action rules that are interpreted directly by the Product Configurator Business API, when the condition is met, the engine forces a UI change (hiding or disabling a product option, attribute, or value). Recommendations are not automatically applied to the UI by the configuration engine alone. To suggest types or relations (products/bundles), typically for up-selling or cross-selling based on their current selections at runtime, use the Run Config Rules action within a Salesforce Flow. See [Run Config Rules Action](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/actions_obj_run_config_rules.htm) in the Revenue Cloud Developer Guide.

- Use an action rule when a selection makes another option invalid or irrelevant. For example, if a user selects a basic warranty, you should "hide" or "disable" the premium support options to prevent a conflicting or impossible setup.
- Use a recommendation rule when you want to nudge the user toward a beneficial add-on. For example, if a user buys a high-end generator, you "recommend" a maintenance service contract. This does not block the user if they choose not to add it.

Here are 3 examples demonstrating how to implement product recommendation rules.

## Example 1: Recommending a Type (Based on Attribute Selection)

This rule is placed within the `GeneratorSet` type. If a user selects an extremely high voltage, the configuration engine recommends a specialized engineer component required for installation or commissioning.



```nolang
type GeneratorSet {
// Attribute input
string Voltage = ["277/480", "7976/13800"];
// Relation to the component type being recommended
relation engineers : engineer[0..99];
// Recommend Engineer Specialist (type) for High Voltage
rule(
Voltage == "7976/13800", "recommend", "type", "EngineerSpecialist"
);
}
// Recommended type
type EngineerSpecialist ;
type engineer;
```

## Example 2: Recommending a Relation (Based on Component Quantity)

This rule recommends adding items to an existing relation (`Accessories`) if the user selects a high-end component (such as the most robust enclosure, `Enclosure_SA3`).



```nolang
type GeneratorSet  {
// Relations defined in the GeneratorSet
relation Enclosures : Enclosure;
relation Accessories : Accessory[1..99]; // The relation being recommended
// Recommend Accessories when maximum sound dB is chosen
rule(
Enclosures[Enclosure_SA3] == 1,
"recommend",
"relation",
"Accessories");
}
type Enclosure ;
type Enclosure_SA3 : Enclosure;
type Accessory ;
```

## Example 3: Recommending a Type (From a Virtual/System Container)

This rule is applied at the Quote or System level (using a `virtual` type) and recommends a system integration product if multiple generators are being configured, reflecting the requirement that large projects often need central control components.



```nolang
@(virtual = true)
type Quote {
// Relation referencing all GeneratorSet instances on the quote
@(sourceContextNode = "SalesTransaction.SalesTransactionItem")
relation lineItems : GeneratorSet[0..10];
// Recommend Switchgear for multi-unit orders
rule(
lineItems[GeneratorSet] > 1,
"recommend",
"type",
"Switchgear"
);
}
type GeneratorSet;
type Switchgear;
```
