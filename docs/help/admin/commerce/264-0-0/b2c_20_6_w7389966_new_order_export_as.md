---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ffd6a384bda3854284816d6db79c00c80e6e0fb12a4eca18f6d7d5930340370
title: Order Export Element Sizes Increased
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_6_w7389966_new_order_export_as.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_6_w7389966_new_order_export_as.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 962bd856805388108def1dfeb7e7b93c1a59f9812cae6f3099d46a6fff910042
description: Version 20.6 of the order.xsd export schema increases the maximum length of product line item product names, address suites, and applied discount price book IDs.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Order Export Element Sizes Increased

Version 20.6 of the order.xsd export schema increases the maximum length of product line item product names, address suites, and applied discount price book IDs.

Why: This change is required to support the integration with Salesforce Order Management.

  
| Element | New Maximum Length | Old Maximum Length |
| --- | --- | --- |
| `complexType.ProductLineItem.product-name` | 4000 | 256 |
| `complexType.Address.suite` | 256 | 32 |
| `complexType.AppliedDiscount.price-book-id` | 256 | 100 |

#### See Also

- [Order Object Import and Export](https://documentation.b2c.commercecloud.salesforce.com/DOC1/topic/com.demandware.dochelp/content/b2c_commerce/topics/import_export/b2c_order_object_import_export.html)