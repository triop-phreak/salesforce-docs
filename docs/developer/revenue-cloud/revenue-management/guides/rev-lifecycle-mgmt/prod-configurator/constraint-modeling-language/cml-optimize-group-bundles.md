---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2816802466ff859f5ccb6fb2cbe3f0c6e454b613c2f1ea396f4fcf084a6913f9
title: "Group Types: Group Bundles That Have Different Relation Layouts"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-optimize-group-bundles.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-group-bundles.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 265da1ee3803c5419209dd079adb14c29340c9ca95c90b9a8d3395b9f2b8e9ea
products:
  - Revenue Cloud
---

# Group Types: Group Bundles That Have Different Relation Layouts

When most bundles share a relation layout but some differ in a relation name, component type, or cardinality, create one group type for each distinct layout.

1.  Create one group type for each distinct relation layout. Each group type inherits from the family type.
2.  Map each bundle product to the group type that matches its layout.
3.  Keep shared attributes and logic on the family type.

In this example, most bundles use `Generator_Standard`. Bundles that allow two fuel tanks use `Generator_TwinTank`.



```nolang
type Generator : LineItem {
    // Shared attributes and logic
    string voltage = ["120V", "240V"];
    string fuelType = ["Gasoline", "Diesel", "Natural Gas"];
    constraint(voltage == "240V" -> fuelType != "Gasoline");
}

type Generator_Standard : Generator {
    // Most bundles
    relation engine : Engine[1];
    relation fuelTank : FuelTank[0..1];
}

type Generator_TwinTank : Generator {
    // Bundles that allow two fuel tanks
    relation engine : Engine[1];
    relation fuelTank : FuelTank[0..2];
}
```

**important:** Don't change cardinalities to make layouts match. For example, merging `[0..1]` and `[0..2]` into `[0..2]` changes what users can configure. Create a group type for every distinct layout, even a layout that only one bundle uses.

The fewer distinct layouts a model has, the more its size goes down.
