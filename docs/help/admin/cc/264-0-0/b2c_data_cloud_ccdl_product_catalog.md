---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f30553ab1f9624161dc6ac0de20d2aeede7019781a5ec4703f2984bbe3912950
title: ccdl_product_catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_ccdl_product_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_ccdl_product_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 090ae08f82549f981557587e0b7cba2a38961405982bf9a65abedefcf666f15b
description: Stores information about B2C Commerce product catalogs. Each record represents a catalog container for categories and products.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# ccdl\_product\_catalog

Stores information about B2C Commerce product catalogs. Each record represents a catalog container for categories and products.

Default refresh frequency: **Daily**.

Primary Key: catalogId.

## Column Reference

  
| Column Name | Data Type | Description |
| --- | --- | --- |
| catalogId | Text | Unique catalog identifier |
| createdDate | Date | Record creation timestamp |
| displayName | Text | Display name of the catalog |
| modifiedDate | Date | Last modification timestamp |
| shortDescription | Text | Brief catalog description |
| tenantId | Text | Tenant identifier |
| version | Text | Schema version identifier |