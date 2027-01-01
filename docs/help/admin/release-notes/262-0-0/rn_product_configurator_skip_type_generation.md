---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 168e055443c4c6594ab4868c7f69418601aff94453cd698868d06f6f167ab2f8
title: Improve Performance for Constraint Models with Many Mapped Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_product_configurator_skip_type_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_product_configurator_skip_type_generation.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78927fa3b701795bde138923ca5b4f346838cbec07213fd14b0c034969ab4e2a
description: Use the skipTypeGeneration property to reduce the storage size and improve the performance of constraint models that map many products to a single type.
products:
  - Cross Cloud
release: "262"
---
# Improve Performance for Constraint Models with Many Mapped Products

Use the skipTypeGeneration property to reduce the storage size and improve the performance of constraint models that map many products to a single type.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**When:** The `skipTypeGeneration` property is available in July 2026.

**How:** When you map a type in your constraint model to hundreds or thousands of products, the model stores each individual product. Storing each product can significantly increase model size and degrade performance. To optimize performance, add the `skipTypeGeneration` property at the top of your constraint model file.

```
property skipTypeGeneration = "true";
```

To omit unused relations in a large classification-based model, use `skipTypeGeneration` together with `allowMissingRelations`.

#### See Also

- [_Revenue Management Developer Guide_ : Relationships](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/cml_relationships.htm)