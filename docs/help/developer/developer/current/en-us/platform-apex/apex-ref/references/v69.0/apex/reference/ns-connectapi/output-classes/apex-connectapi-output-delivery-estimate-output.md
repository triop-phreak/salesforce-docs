---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59a8cd600cf3c747610c9459ca97b6a7ae9b416b881b72ff28532b3d14927e47
title: ConnectApi.DeliveryEstimateOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-delivery-estimate-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-delivery-estimate-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 550cc0fda7c645674852d4db8ad260174d55d091ed4c59f3b22b90925c14bd76
products:
  - Salesforce Platform
---

# ConnectApi.DeliveryEstimateOutputRepresentation

Delivery estimation information for products.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`error`|[ConnectApi.DeliveryEstimationErrorOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-delivery-estimation-error-output.md)|Any error that was returned, including the error code and error message.|63.0|
|`location`|String|Location external reference.|63.0|
|`productDeliverEstimations`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)[ConnectApi.ProductDeliverEstimationOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-deliver-estimation-output.md)|List of product delivery estimations.|63.0|
|`shippingCarrierMethodExternalReference`|String|Shipping carrier method external reference.|63.0|

