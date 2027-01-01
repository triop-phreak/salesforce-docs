---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c98b7805a77791ce0e45725359620b5c23c1d7cd4aaf6b29fa26ec2578b8369d
title: ccdl_product_category
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_ccdl_product_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_ccdl_product_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 649d4c6dec26235c5219d7f158ecc7f1b71192d7daed696cb3fb43e698acb617
description: Contains category hierarchy information within B2C Commerce catalogs. Each record represents a category with its parent relationship and metadata.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# ccdl\_product\_category

Contains category hierarchy information within B2C Commerce catalogs. Each record represents a category with its parent relationship and metadata.

Default refresh frequency: **Daily**.

Primary Key: (catalogId, categoryId).

## Column Reference

  
| Column Name | Data Type | Description |
| --- | --- | --- |
| catalogId | Text | Parent catalog identifier |
| categoryId | Text | Unique category identifier |
| createdDate | Date | Record creation timestamp |
| description | Text | Category description |
| displayName | Text | Display name of the category |
| modifiedDate | Date | Last modification timestamp |
| name | Text | Category name |
| parentCategoryId | Text | Parent category identifier for hierarchy |
| rootCategory | Boolean | Whether this is a root category |
| tenantId | Text | Tenant identifier |
| validFrom | Date | Category availability start date |
| validTo | Date | Category availability end date |
| version | Text | Schema version identifier |