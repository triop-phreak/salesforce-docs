---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dcb0f7513245c513ddeecc173c77d5e721822eefc4adfaa38103d9a1e6941a2
title: "Automatically Add a Product: Define as a Separate Constraint"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-best-practice-add-product.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-add-product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db594614364c8d58f7bd14d8596ba6bc2005c7d7b0cadd42a60915342175b125
products:
  - Revenue Cloud
---

# Automatically Add a Product: Define as a Separate Constraint

To automatically add a product and also set attributes on the product, define these procedures as separate constraints.

If you need to automatically add a product, and also set attributes on the product, define these procedures as separate constraints, as in this example.


```nolang
constraint(laptop[Laptop] > 0, warranty[Warranty] > 0);
constraint(warranty[Warranty] > 0, warranty[Warranty].type == “Premium”);
```

Avoid this example, which automatically adds a product and sets attributes on the product, in the same constraint.


```nolang
constraint(laptop[Laptop] > 0, warranty[Warranty] > 0 && warranty[Warranty].type == "Premium");
```

