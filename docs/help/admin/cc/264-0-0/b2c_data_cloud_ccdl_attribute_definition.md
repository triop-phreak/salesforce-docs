---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d55f8e048b7f78c518c5971ac856edb8a132e3bb44f947ded9518c10cffbe11c
title: ccdl_attribute_definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_ccdl_attribute_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_ccdl_attribute_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac85cc0836557f61ba586349d91e5a974f9cf3948293832c60eea70bfacf9ffb
description: Defines custom B2C Commerce attributes and their data types. Each record represents an attribute definition that can be assigned values for various entities.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# ccdl\_attribute\_definition

Defines custom B2C Commerce attributes and their data types. Each record represents an attribute definition that can be assigned values for various entities.

Default refresh frequency: **Daily**.

Primary Key: (entity, id).

## Column Reference

  
| Column Name | Data Type | Description |
| --- | --- | --- |
| entity | String | Entity type the attribute applies to (for example, "product", "customer\_profile") |
| id | String | Unique attribute definition identifier (format: tenant\_entity\_attributeName) |
| name | String | Name of the custom attribute |
| type | String | Data type of the attribute value |