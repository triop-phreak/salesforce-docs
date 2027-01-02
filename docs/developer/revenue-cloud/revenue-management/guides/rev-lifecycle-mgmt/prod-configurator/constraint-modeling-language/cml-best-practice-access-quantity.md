---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 578763df23aea7e7187299dcb5f6fb1e951fa7f77567c151d648765ac7813ddd
title: "Access Quantity in CML: Cardinality and Attribute Constraints"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-best-practice-access-quantity.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-access-quantity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28c1cf758ca9690a39c642e4af4a8e3686836db8b398f570453d3486ea3b652c
products:
  - Revenue Cloud
---

# Access Quantity in CML: Cardinality and Attribute Constraints

There are two ways to access quantity in CML. Use cardinality constraints and attribute constraints correctly for best performance.

There are two ways to access quantity in CML:

A cardinality constraint creates or validates the presence of components. The constraint engine adds or removes instances to satisfy the conditions of the constraint.

An attribute constraint, such as lineItemQuantity or ItemEndQuantity, only reads or validates. The constraint engine validates the expression, but doesn't configure to satisfy the conditions of the constraint

For best performance, follow these guidelines:

-   Use a cardinality constraint whenever possible. Use `lineItemQuantity` or `ItemEndQuantity` only when a cardinality constraint can't meet the business need.
-   Treat `lineItemQuantity` and `ItemEndQuantity` as read-only. Use only in calculation or evaluation rules.
-   Keep scope in mind. When a product can have multiple instances, read `lineItemQuantity` or `ItemEndQuantity` per instance. Avoid reading the attribute at a parent or aggregate scope where it can be unbound or ambiguous.
-   Don't use `lineItemQuantity` or `ItemEndQuantity` to create components. Drive component creation by cardinality, not by attribute references.

Use constraint patterns similar to these examples. Do this.


```nolang
constraint(mouse[Mouse] == warranty[Warranty])
```

Avoid this.


```nolang
constraint(mouse[Mouse].lineItemQuantity == warranty[Warranty].lineItemQuantity)
```

Do this.


```nolang
constraint(mouse[Mouse] == 3)
```

Avoid this.


```nolang
constraint(mouse[Mouse].lineItemQuantity == 3)
```

