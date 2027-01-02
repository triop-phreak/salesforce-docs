---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30da4f76898c8b4185464a7d2ad98188cb5732f9481660e8176a7781c2197c67
title: Require Rule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-require-rule.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-require-rule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: debe18f5db293fa080caf0d8dca294c5a0b2fb82fa7c1842824f4f85a8b1a5bc
products:
  - Revenue Cloud
---

# Require Rule

The require rule requires certain components to be included in a relationship when specified conditions are met.

Required components can have attributes and quantity specified. The require rule can include an optional explanation message, for the rule failure explanation.

In certain scenarios, you can independently add a type at the header level. This means you can include a specific type even if it isn't explicitly defined as part of any of the relationships you've configured. This capability offers flexibility in managing and including necessary types that might not always fall under a specific relationship structure.

**note:** If a require rule auto-adds a product that has one or more Product Selling Model Options (PSMOs), set one PSMO on the product to Default. The system uses the default PSMO to determine which pricebook entry to use for the auto-added product. For more information, see [Manage Product Selling Model](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_selling_model.htm) in Revenue Cloud in Salesforce Help.

The require rule has this syntax:


```nolang
require(logic expression, relationship[type]{var=value,…,var=value}==integer value, "Explanation message");
```

In this example, the require rule specifies that if the number of engineers is more than 0, installation is required. The installation will be automatically added upon adding an engineer.


```nolang
type GeneratorSet {
    relation engineers : engineer[0..99];
relation installation : install[0..5];
   require(engineers[engineer] > 0, installation[install], "Installation is required if engineers are present");
}
type engineer{}
type install{}

```

