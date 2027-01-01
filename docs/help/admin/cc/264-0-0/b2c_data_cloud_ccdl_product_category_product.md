---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 619f9aa4008fc324b0304c1c55fd678347bd62c6deccaae2204e9ec27dfaea32
title: ccdl_product_category_product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_ccdl_product_category_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_ccdl_product_category_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: faa49660675c1a400936b2b0aae82258fd0a0fa58654d5bec74e270e691a94c4
description: Assignment table linking B2C Commerce products to catalog categories, keyed by catalogId, productCategoryId, and productId. Each row flags whether the assignment is the product's primary or classification category.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# ccdl\_product\_category\_product

Assignment table linking B2C Commerce products to catalog categories, keyed by catalogId, productCategoryId, and productId. Each row flags whether the assignment is the product's primary or classification category.

Default refresh frequency: **Daily**.

Primary Key: (catalogId, productCategoryId, productId).

## Column Reference

  
| Column Name | Data Type | Description |
| --- | --- | --- |
| catalogId | Text | Catalog identifier |
| classification | Boolean | Whether this is the classification category |
| primary | Boolean | Whether this is the primary category for the product |
| productCategoryId | Text | Category identifier |
| productId | Text | Product identifier |
| tenantId | Text | Tenant identifier |
| version | Text | Schema version identifier |