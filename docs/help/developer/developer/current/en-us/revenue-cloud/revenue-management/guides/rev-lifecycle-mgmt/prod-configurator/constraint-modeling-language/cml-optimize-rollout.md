---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df8191c99b0820f1e6b21ead7b496824aedf74066616dd9040500c0095e4f0b6
title: Roll Out Constraint Model Optimizations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-optimize-rollout.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-rollout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba6b20b246a1dbfab793852c38de35a9fce4ffd9024a1b287268b7ec70360d60
products:
  - Revenue Cloud
---

# Roll Out Constraint Model Optimizations

To optimize a constraint model without changing its configuration behavior, make the changes in this order.

1.  Save a baseline. Keep a copy of the CML, the product type associations, classification mappings, and relation associations. Record which products are active.
2.  Group bundles by exact relation layout. Compare relation names, component types, and minimum and maximum cardinalities. Also check bundle-specific attributes, constraints, rules, annotations, and references to the bundle type name. Before you remove a type, make sure its behavior is preserved.
3.  Declare each distinct layout once, on the family type or on group types. See [Shared Relations: Declare Identical Relations Once](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-share-relations.md) and [Group Types: Group Bundles That Have Different Relation Layouts](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-group-bundles.md).
4.  Update every type association and verify the resolved products. Declare only the attributes that the model needs. See [Type Associations: Include Only the Products and Attributes the Model Needs](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-type-associations.md).
5.  Keep every bundle's product relationships. If a component appears under two bundles, check that it resolves to the correct relationship for each bundle.
6.  Remove only the bundle types that are redundant. Make sure nothing still references them.
7.  Set `skipTypeGeneration` to `true`. If you set `allowMissingRelations` to `true`, remove the relations that no logic references. See [Type Generation: Map Products Directly to Declared Types](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-skip-type-generation.md) and [Relations: Declare Only the Relations Your Logic Uses](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-allow-missing-relations.md).
8.  Test the model's functional behavior and measure its performance.
9.  Roll out one model at a time, starting with the model whose size you expect to go down the most.
