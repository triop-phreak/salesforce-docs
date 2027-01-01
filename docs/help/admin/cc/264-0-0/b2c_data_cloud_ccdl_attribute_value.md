---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de8b9fd0dfbdc52e35e2b763508b7c681a4f9e918b623abf07157e20e1216d42
title: ccdl_attribute_value
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_ccdl_attribute_value.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_ccdl_attribute_value.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8bb740eaf9197e5b5777860df7b1535eaacaff0785e5fb3542c7d94837208ce
description: Contains attribute values for various B2C Commerce entities. This is a generalized table for storing custom attributes across different entity types.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# ccdl\_attribute\_value

Contains attribute values for various B2C Commerce entities. This is a generalized table for storing custom attributes across different entity types.

Default refresh frequency: **Daily**.

Primary Key: (entity, entityId).

## Column Reference

  
| Column Name | Data Type | Description |
| --- | --- | --- |
| attributeDefinitionId | Text | Reference to attribute definition |
| attributeName | Text | Name of the custom attribute |
| entity | Text | Entity type |
| entityId | Text | Entity identifier |
| id | Text | Unique record identifier (format: tenant\_entity\_entityId\_attributeName) |
| locale | Text | Locale for localized values |
| value | Text | Attribute value |