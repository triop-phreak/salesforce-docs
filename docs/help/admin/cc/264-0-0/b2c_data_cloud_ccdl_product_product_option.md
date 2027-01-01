---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1b618ad53b92a44d9f14926ed64f21fa5adc47510198eaa6b1124dfbe8e7850
title: ccdl_product_product_option
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_ccdl_product_product_option.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_ccdl_product_product_option.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eda7e7f674e4616d17bf58d7bed4e5488d213d7e4772342ed67c6c66ccc17739
description: Junction table linking B2C Commerce products to the product options available on them, keyed by productId and productOptionId. Each row associates one product with one option defined in ccdl_product_option.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# ccdl\_product\_product\_option

Junction table linking B2C Commerce products to the product options available on them, keyed by productId and productOptionId. Each row associates one product with one option defined in ccdl\_product\_option.

Default refresh frequency: **Daily**.

Primary Key: (productId, productOptionId).

## Column Reference

  
| Column Name | Data Type | Description |
| --- | --- | --- |
| productId | Text | Product identifier |
| productOptionId | Text | Option identifier |
| tenantId | Text | Tenant identifier |
| version | Text | Schema version identifier |