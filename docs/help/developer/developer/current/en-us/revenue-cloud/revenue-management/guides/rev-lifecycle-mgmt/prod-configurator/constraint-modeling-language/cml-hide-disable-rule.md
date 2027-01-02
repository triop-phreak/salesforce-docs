---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e398c5071eb9c00079976be9e4abafc61d4af1a29d7fda5c2ad2513d7b032079
title: Hide or Disable Rule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-hide-disable-rule.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-hide-disable-rule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5ffdf764abdc57671a30a48667f253691668dc229d7a9b34f93bc7a7765b792
products:
  - Revenue Cloud
---

# Hide or Disable Rule

The Hide or Disable Rule uses the rule() keyword to conditionally remove an element from the selection menu (hide) or preserve it in the menu while preventing user selection (disable).

This functionality can be applied.

- On a bundle, hide a component to remove it from the selection menu, or disable a component to preserve it in the menu but prevent users from selecting options for it.
- On an individual product, hide an attribute to remove it from the selection menu, or disable an attribute to preserve it in the menu but prevent users from selecting options for it.
- On an attribute, hide or disable an attribute value to preserve it in the menu but prevent users from selecting options for it. For attribute values, the hide and disable rules have the same behavior.

**note:** In Visual Builder in Salesforce, for attribute values, only the hide rule is enabled. When you apply the hide rule to an attribute value in Visual Builder, the value appears in the menu but selections are disabled.

The hide and disable rules use this syntax, where `action` is replaced by either `hide` or `disable`.



```nolang
rule(logic expression, action, actionScope, actionTarget)
rule(logic expression, action, actionScope, actionTarget, actionClassification, actionValueTarget)

```

## Target Multiple Elements in One Rule

You can apply the same hide or disable action to several elements in one rule.

- To target several values of one attribute, list the values in `actionValueTarget`, for example, `["7976/13800", "4160/7200"]`. See rule 4 in the code sample.
- To target several attributes or relations, list a group of target arguments for each target. Each group is `actionScope` and `actionTarget`, plus `actionClassification` and `actionValueTarget` when you target a component type or an attribute value. When the logic expression is true, the action applies to every listed target. See rule 6 in the code sample.

Use one of these forms, where `action` is `hide` or `disable`.



```nolang
rule(logic expression, action, actionScope, actionTarget, actionScope, actionTarget, ...)
rule(logic expression, action, actionScope, actionTarget, actionClassification, actionValueTarget, actionScope, actionTarget, actionClassification, actionValueTarget, ...)
```

Existing single-target rules work without changes. A multi-target rule has these requirements.

- The action applies the same way to all targets in the rule. To hide some elements and disable others, write a separate rule for each action.
- A rule must have at least one target. You can't save a rule with no targets.
- Each target can appear only once in a rule. Duplicate targets are flagged when you save the rule.
- Targets that are invalid or deleted show as warnings.

When `requiredKW` is 500 or less, rule 6 disables both `StarterMotor_Advanced` and `OutputTerminals2HoleLugNEMA`, so users can't select either component in the configurator.

## Example: Hiding and Disabling Features

In the example in this section, rules rely on specific variables to define the scope and target of the action.

| Variable in Rule                 | Purpose                                                             | Example from Generator Set              | Description                                                                                                                                    |
| -------------------------------- | ------------------------------------------------------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `logic expression` (Declaration) | Condition upon which the rule occurs.                               | `requiredKW <= 500`                     | The logical test that triggers the action.                                                                                                     |
| `action`                         | Designates whether the rule is hide or disable.                     | `"hide", "disable"`                     | Determines if the element is removed from view or made unselectable.                                                                           |
| `actionScope`                    | Designates whether the rule acts on an attribute or relation scope. | `"attribute", "relation`"               | Specifies if the target is a variable property or a component relationship.                                                                    |
| `actionTarget`                   | Designates the specific variable or relation that the rule acts on. | `"Voltage", "StarterMotors"`            | The Constraint Modeling Language (CML) name of the attribute or relation.                                                                      |
| `actionClassification`           | Designates whether the rule acts on a type or a value.              | `"type", "value"`                       | Used when targeting components within a relation (type) or specific options within an attribute domain (value).                                |
| `actionValueTarget`              | Designates the specific type or value that the rule acts on.        | `"7976/13800", "StarterMotor_Advanced"` | The specific string value or type name to hide or disable. To target several values of the same attribute, list the values in square brackets. |



```nolang
// --- Component Definitions (For relations used in the rules) ---
type LineItem;
type EngineModel : LineItem;
type StarterMotor : LineItem;
type OutputTerminal : LineItem;
type OutputTerminals2HoleLugNEMA : OutputTerminal; // Specific terminal type
type GeneratorSet : LineItem {
// Attributes subject to hide/disable rules
int requiredKW = [101..10000];
string Voltage = ["220/380", "240/416", "4160/7200", "7976/13800"]; // Voltage is the attribute being hidden/disabled
string specialApplication = ["None - Standard", "Motor Starting"]; // specialApplication attribute contains a value to hide
// Relations subject to hide/disable rules
relation StarterMotors : StarterMotor; // Relation target (component) to hide/disable
relation OutputTerminals : OutputTerminal[0..99]; // Relation being acted upon
// 1. Disable a Component (Type) in a Relation
// If requiredKW is too low (<= 500 kW), the advanced starter motor component is disabled (visible but unselectable).
rule(
requiredKW <= 500,
"disable",
"relation",
"StarterMotors",
"type",
"StarterMotor_Advanced"     );
// 2. Hide an Attribute
// If the Generator is configured for a special purpose (Motor Starting), hide the Voltage attribute entirely.
rule(
specialApplication == "Motor Starting",
"hide",
"attribute",
"Voltage"
);
// 3. Hide a Specific Attribute Value
// If the power requirement is low (< 2000 kW), hide the high voltage option (7976/13800) from the Voltage attribute domain.
rule(
requiredKW < 2000,
"hide",
"attribute",
"Voltage",
"value",
"7976/13800"
);
// 4. Hide Multiple Attribute Values
// If the power requirement is very low (< 2000 kW), hide both high voltage options (7976/13800 and 4160/7200) from the Voltage attribute domain.
rule(
requiredKW < 2000,
"hide",
"attribute",
"Voltage",
"value",
["7976/13800", "4160/7200"]
);
// 5. Disable a Component Type (Alternate Syntax using the component name)
// Disable the OutputTerminals2HoleLugNEMA component if the required KW is high.
rule(
requiredKW >= 5000,
"disable",
"relation",
"OutputTerminals",
"type",
"OutputTerminals2HoleLugNEMA"
);
// 6. Disable Multiple Component Types in One Rule
// If requiredKW is too low (<= 500 kW), disable both the advanced starter motor and the NEMA output terminal.
rule(
requiredKW <= 500,
"disable",
"relation", "StarterMotors", "type", "StarterMotor_Advanced",
"relation", "OutputTerminals", "type", "OutputTerminals2HoleLugNEMA");
}
type StarterMotor_Advanced : StarterMotor; // Subtype used in the rule
```
