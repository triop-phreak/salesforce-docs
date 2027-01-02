---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1c7c819a046bb8288e5705d74be1474f8241fcd088e58fae5ca501d6d67cf00
title: "Default Quantities: Consolidate Multiple Defaults into a Single Rule"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-best-practice-consolidate-defaults.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-consolidate-defaults.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a89bab0cb66626d844a444c85fc310939013a19b9ab9a73da1140e133534bf6f
products:
  - Revenue Cloud
---

# Default Quantities: Consolidate Multiple Defaults into a Single Rule

Apply dynamic, overridable default quantities to a single component based on multiple states of a driving attribute, using one derived variable and a single setdefault rule.

Apply dynamic, overridable default quantities to a single component based on multiple possible states of a driving attribute. This process avoids rule conflicts where only the last rule evaluates.

When multiple `setdefault` rules target the same assignment in the RHS, evaluations can conflict. For example, a conflict can result when the rule targets the same relation and type, such as `accessories[Accessory] == ...`. The condition side can use different expressions, but if the rules resolve to the same target on the assignment side, behavior can become order-dependent and lead to inconsistent outcomes.

For example, if you want to set a default for the quantity of `Accessories` based on the selected `DutyRating` of a Generator Set, writing three separate `setdefault` rules causes inconsistent behavior depending on the quantity changes of the accessories.

To prevent the conflict, consolidate the conditional logic into a single derived variable using nested ternary expressions, such as `? :`. Then, apply a single `setdefault` rule using that newly derived variable to drive the relation's quantity.

This example shows the recommended process, consolidating the logic into a single variable and rule.



```nolang
type GeneratorSet : LineItem {
    string DutyRating = ["Prime Power (PRP)", "Continuous Power (COP)", "Emergency Standby Power (ESP)"];

    relation accessories : Accessory[1..99] {
        default Accessory(1);
    }

    // 1. Consolidate the conditional logic into a single integer variable
    int defaultAccessoryQty = (DutyRating == "Prime Power (PRP)") ? 2 : ((DutyRating == "Continuous Power (COP)") ? 4 : 6);

    // 2. Create a dynamic informational message
    string infoMsg = DutyRating + " accessory default overridden";

    // 3. Apply a single setdefault rule using the derived variable
    setdefault(
        DutyRating in ["Prime Power (PRP)", "Continuous Power (COP)", "Emergency Standby Power (ESP)"],
        accessories[Accessory] == defaultAccessoryQty,
        infoMsg
    );
}

```

Avoid the process shown in this example, which includes multiple conflicting `setdefault` rules.



```nolang
type GeneratorSet : LineItem {
    string DutyRating = ["Prime Power (PRP)", "Continuous Power (COP)", "Emergency Standby Power (ESP)"];

    relation accessories : Accessory[1..99] {
        default Accessory(1);
    }

    // X AVOID: Multiple setdefault rules targeting the same relation.
    // Only the last rule will reliably evaluate.
    setdefault(DutyRating == "Prime Power (PRP)", accessories[Accessory] == 2, "PRP error");
    setdefault(DutyRating == "Continuous Power (COP)", accessories[Accessory] == 4, "COP error");
    setdefault(DutyRating == "Emergency Standby Power (ESP)", accessories[Accessory] == 6, "ESP error");
}

```
