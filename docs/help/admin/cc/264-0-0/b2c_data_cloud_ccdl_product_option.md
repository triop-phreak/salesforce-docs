---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d60a3e1473cf577b5036069084ed00a7dc36835722f4bfa6fba3804c1d83b6de
title: ccdl_product_option
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_ccdl_product_option.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_ccdl_product_option.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6537e22b340d1c50b9d9e4137b3c3097113de80f5496bf421604d68e0b8ea19
description: Definition table for B2C Commerce product options such as gift wrapping or warranties, keyed by productId and productOptionId. Each row carries the option's display name, description, default value, and whether it's shared across products.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# ccdl\_product\_option

Definition table for B2C Commerce product options such as gift wrapping or warranties, keyed by productId and productOptionId. Each row carries the option's display name, description, default value, and whether it's shared across products.

Default refresh frequency: **Daily**.

Primary Key: (productId, productOptionId).

## Column Reference

  
| Column Name | Data Type | Description |
| --- | --- | --- |
| createdDate | Date | Record creation timestamp |
| defaultProductOptionValue | Text | Default selected option value |
| description | Text | Option description |
| displayName | Text | Display name of the option |
| lastModified | Date | Last modification timestamp |
| productId | Text | Product identifier (null if shared option) |
| productOptionId | Text | Unique option identifier |
| shared | Boolean | Whether option is shared across products |
| tenantId | Text | Tenant identifier |
| version | Text | Schema version identifier |