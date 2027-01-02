---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01dfe36d5b6c565121a47aa93b6fc1cf9bbe13f20757487ca33b52de435f000f
title: "Relations: Declare Only the Relations Your Logic Uses"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-optimize-allow-missing-relations.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-allow-missing-relations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a4262d53721c32cc23943ef2694656bbca1b8bdfbe3910d445c056e819c79c9
products:
  - Revenue Cloud
---

# Relations: Declare Only the Relations Your Logic Uses

When bundles have many product relationships in the catalog but your logic references only some of them, set `allowMissingRelations` to `true` and declare only the relations that you use.

By default, the CML must declare a relation for every product relationship in the catalog. When `allowMissingRelations` is `true`, you can leave out relations that no logic references, which reduces model size.

When possible, avoid this example, which declares every relationship in the catalog even though the logic uses only `engine` and `panel`:



```nolang
type Generator : LineItem {
    string voltage = ["120V", "240V"];
    relation engine : Engine;
    relation panel : ControlPanel;
    relation warranty : Warranty;     // No constraints
    relation manuals : Literature;    // No constraints
    relation packaging : Packaging;   // No constraints
    require(true, engine[1], "Every generator requires an engine");
    exclude(voltage == "120V", panel[ThreePhasePanel], "Three-phase panels need 240V");
}
```

Follow this example, which declares only the relations that the logic uses:



```nolang
property allowMissingRelations = true;

type Generator : LineItem {
    string voltage = ["120V", "240V"];
    relation engine : Engine;
    relation panel : ControlPanel;
    require(true, engine[1], "Every generator requires an engine");
    exclude(voltage == "120V", panel[ThreePhasePanel], "Three-phase panels need 240V");
}
```

Keep these considerations in mind:

- Keep a relation declared if a constraint, rule, message, or table references it, or if the model must enforce its cardinality.
- The product relationships for undeclared relations stay in the catalog.
- The model doesn't validate undeclared relations. Test that you can still select, change the quantity of, save, and reopen the components under those relations.
- You can use this property together with shared relations and group types. Declare each shared relation once, and declare only the relations that you need.

For more information, see [Relationships](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-relationships.md).
