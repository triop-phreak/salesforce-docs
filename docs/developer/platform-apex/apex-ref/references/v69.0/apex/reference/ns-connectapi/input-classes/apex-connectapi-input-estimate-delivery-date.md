---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8e740c1e686e5d7bad8dcfe052cae50c8a16daf3af73ae3eddb6f648922d450
title: ConnectApi.EstimateDeliveryDateInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-estimate-delivery-date.md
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

