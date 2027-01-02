---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05d4a2fead814588ad884a143bbd14389f05e3257dd45a55166e1579f2aa32c1
title: "Relationship Cardinality: Specify the Smallest Range Required"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-best-practice-cardinality.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-cardinality.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3edc146fe704e0f60f153f54f4884a6bf970a683b165732450fa8cb1ee40a005
products:
  - Revenue Cloud
---

# Relationship Cardinality: Specify the Smallest Range Required

Specify the smallest required cardinality for a variable so the constraint engine tests fewer combinations of values and performs better.

In a relationship, cardinality is the quantity of instances of the same type. Specify the smallest required cardinality for a variable, to avoid testing unneeded combinations of values. If you specify a higher cardinality than required, or don't specify cardinality, the constraint engine tests more combinations, which impacts performance.

This example doesn't specify cardinality. The constraint engine tries to set a quantity with 1, 2, 3, all the way up to 9,999:


```nolang
relation engine : Engine;
```

This example specifies minimum and maximum cardinality as 0 and 1, so the constraint engine sets the quantity to 1. The engine tests fewer combinations to find a solution.


```nolang
relation engine : Engine[0..1];
```

