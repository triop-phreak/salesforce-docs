---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79963723ed1c1053b59b5b5ba29952082ace71f9fe5b493eefe972811c97c2fd
title: ConnectApi.ShippingCarrierInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-shipping-carrier.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-shipping-carrier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20422e4a983215fa5570741fee9cb90a6307f0b6038a4a3dac9c6a8b6a96da7f
products:
  - Salesforce Platform
---

# ConnectApi.ShippingCarrierInputRepresentation

Shipping carrier.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`externalReference`|String|Unique code, reference, or identifier for the shipping carrier used by external systems.|Optional|63.0|
|`shippingCarrierMethods`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)[ConnectApi.ShippingCarrierMethodInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-shipping-carrier-method.md)|List of shipping carrier methods.|Required|63.0|

