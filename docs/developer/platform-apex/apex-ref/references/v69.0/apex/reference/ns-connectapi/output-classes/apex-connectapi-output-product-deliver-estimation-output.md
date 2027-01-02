---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 579e6fa0ba637c4311670b4465c7c4017e9bcbb9c986df88124ea5eaed1f1939
title: ConnectApi.ProductDeliverEstimationOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-deliver-estimation-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-deliver-estimation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c98d898a1db0393b077f13f3b642383757da934a417b9291242de56f5ac4b0b8
products:
  - Salesforce Platform
---

# ConnectApi.ProductDeliverEstimationOutputRepresentation

Delivery estimation information for each product.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`estimatedDeliveryDate`|[ConnectApi.EstimateDeliveryDateOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-estimate-delivery-date-output.md)|Estimated delivery date.|63.0|
|`estimatedShipDate`|Datetime|Estimated shipping date.|63.0|
|`quantity`|Double|Product quantity.|63.0|
|`routingCalculationType`|String|Routing calculation type.|63.0|
|`stockKeepingUnit`|String|Product stock keeping unit (SKU).|63.0|

