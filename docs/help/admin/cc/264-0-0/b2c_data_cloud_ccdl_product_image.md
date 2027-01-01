---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33988bc0abada2c7a4bb30feb2656bfdad14ac84881c4d2b148a59c06b717b2e
title: ccdl_product_image
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_ccdl_product_image.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_ccdl_product_image.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f82314b785bb1a24c00f1d080074fecf15aab4d1c02d2c24fbfc779d8f345b7c
description: Stores B2C Commerce product image metadata and paths. Each record represents an image associated with a product.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# ccdl\_product\_image

Stores B2C Commerce product image metadata and paths. Each record represents an image associated with a product.

Default refresh frequency: **Daily**.

Primary Key: (imagePath, productId).

## Column Reference

  
| Column Name | Data Type | Description |
| --- | --- | --- |
| altText | String | Alternative text for accessibility |
| imagePath | String | Path to the image resource |
| imageType | String | Type of image (for example, large, small) |
| productId | String | Product identifier |
| tenantId | String | Tenant identifier |
| title | String | Image title |
| version | String | Schema version identifier |