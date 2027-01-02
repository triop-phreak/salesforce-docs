---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f81caef19b527805e707dfae517d35144a11dd01ad027ef7c39e9e05ee2e70a3
title: ConnectApi.AttributeSetInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-product-attribute-set.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-product-attribute-set.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89e395b5dba5a2f06c009acceeb1051abfa5df90d4b1d2f37a7c1d5f4f5e9986
products:
  - Salesforce Platform
---

# ConnectApi.AttributeSetInputRepresentation

Attribute set information input.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`attributes`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<`String`>|List of up to 5 attribute API names. Required if creating a new attribute set.|Optional|62.0|
|`id`|String|If updating an attribute set, the ID of the existing attribute set for the variation parent product.|Optional|62.0|
|`name`|String|Attribute set name for a new attribute set.|Optional|62.0|

