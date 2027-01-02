---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc5eb4371b992e17e1b262d021788b3b93dcc4c54d5eacb9c1d53fe6a3d98643
title: ConnectApi.EstimateDeliveryDateInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-estimate-delivery-date.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-estimate-delivery-date.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5dee4d9f6f70788e23b9bbf99ca70f924e1c643437c2e5215143facd9563e25e
products:
  - Salesforce Platform
---

# ConnectApi.EstimateDeliveryDateInputRepresentation

Delivery date estimation information.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`deliveryAddress`|[ConnectApi.DeliveryAddressInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-delivery-address.md)|Delivery address.|Optional|63.0|
|`locations`|String|List of location external references.|Optional|63.0|
|`products`|[ConnectApi.DeliveryEstimationProductInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-delivery-estimation-product.md)|List of products included in delivery estimation.|Required|63.0|
|`shippingCarrier`|[ConnectApi.ShippingCarrierInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-shipping-carrier.md)|Shipping carrier used to deliver the order.|Required|63.0|

