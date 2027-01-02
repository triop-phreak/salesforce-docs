---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 408ebce52b059746ca61f07462f2da6fb677d797d8f5e4e57f6ef3967bc21216
title: ConnectApi.ShippingCarrierInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-shipping-carrier.md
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

