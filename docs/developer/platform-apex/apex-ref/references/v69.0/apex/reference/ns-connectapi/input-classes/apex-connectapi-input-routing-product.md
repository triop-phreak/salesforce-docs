---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5999bfba0733b9f23bc46f3daa3a4c8ce5647a3da0de83cb6af2ebf18a421fae
title: ConnectApi.RoutingProductInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-routing-product.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-routing-product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5994f75780952be23cf53013f5d4259c49379dbcca656fd60294cea5d13ac0ae
products:
  - Salesforce Platform
---

# ConnectApi.RoutingProductInputRepresentation

A product to route, including its SKU and requested quantity.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`quantity`|Double|The quantity of the requested product. Enter a value greater than 0.|Required|67.0|
|`stockKeepingUnit`|String|The product's stock keeping unit (SKU).|Required|67.0|

