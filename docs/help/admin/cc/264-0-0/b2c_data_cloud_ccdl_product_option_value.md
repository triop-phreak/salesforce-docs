---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ee8fd85a48709bc5aba17a5e78ed6cd3018f68e22e38301c54ce2973c578170
title: ccdl_product_option_value
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_ccdl_product_option_value.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_ccdl_product_option_value.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 404676cf79a1e387b7cda3058b9237f7ba78987a6ecde25830a45e0ef2773380
description: Selectable values for B2C Commerce product options, keyed by productId, productOptionId, and valueId. Each row is one choice for an option — for example, One Year or Two Year for an Extended Warranty — with its SKU extension.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# ccdl\_product\_option\_value

Selectable values for B2C Commerce product options, keyed by productId, productOptionId, and valueId. Each row is one choice for an option — for example, One Year or Two Year for an Extended Warranty — with its SKU extension.

Default refresh frequency: **Daily**.

Primary Key: (productId, productOptionId, valueId).

For example, for an "Extended Warranty" product option, product option values can include "One Year", "Two Year", and so on.

## Column Reference

  
| Column Name | Data Type | Description |
| --- | --- | --- |
| default | Boolean | Whether this is the default value |
| productId | Text | Product identifier (null if shared) |
| productOptionId | Text | Parent option identifier |
| skuExtension | Text | SKU extension for this option value |
| tenantId | Text | Tenant identifier |
| value | Text | Display value |
| valueId | Text | Unique value identifier |
| version | Text | Schema version identifier |