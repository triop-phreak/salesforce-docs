---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3d55fc0fbd93cd9337c4f13fdad9dca5bb0e16d9972f4f787c0868c9993bf06
title: ConnectApi.RoutingProductInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-routing-product.md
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

