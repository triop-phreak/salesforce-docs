---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07fa8286d7d9da71e39b724e73848fa0106f5bcf0542bf8270031d5ce08db820
title: "Shared Relations: Declare Identical Relations Once"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-optimize-share-relations.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-share-relations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bef2978b14d30a8b846ad13d4dbe09990661f0040dd8d78fb9b800acbe5584f3
products:
  - Revenue Cloud
---

# Shared Relations: Declare Identical Relations Once

When many bundle products have leaf types that declare identical relations, declare the relations once on the family type and map every bundle product to that type.

Relations are identical when they have the same names, component types, and cardinalities.

When possible, avoid this example, where each bundle's leaf type declares the same relations:



```nolang
type Generator : LineItem {
    string voltage = ["120V", "240V"];
    string fuelType = ["Gasoline", "Diesel", "Natural Gas"];
    constraint(voltage == "240V" -> fuelType != "Gasoline");
}

type Generator_G100 : Generator {
    relation engine : Engine[1];
    relation panel : ControlPanel[0..1];
}

type Generator_G200 : Generator {
    relation engine : Engine[1];
    relation panel : ControlPanel[0..1];
}
// Repeated for every bundle
```

Follow this example, which declares each relation once. Every bundle product maps to `Generator`.



```nolang
type Generator : LineItem {
    string voltage = ["120V", "240V"];
    string fuelType = ["Gasoline", "Diesel", "Natural Gas"];
    relation engine : Engine[1];
    relation panel : ControlPanel[0..1];
    constraint(voltage == "240V" -> fuelType != "Gasoline");
}
```

When you consolidate the relations, keep these elements:

- All component types, attributes, constraints, rules, and messages.
- The product relationships (Product Related Components) for each bundle in the catalog. The relation declarations in CML don't replace them.

To combine different relations on one type into a single relation, see [Relationships: Combine Relationships to Reduce Performance Impact](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-combine-relationships.md).
