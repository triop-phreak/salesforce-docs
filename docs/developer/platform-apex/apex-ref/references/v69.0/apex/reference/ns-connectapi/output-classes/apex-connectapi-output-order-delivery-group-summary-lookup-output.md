---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e21c4fc9737c3514a1a9ae723fdf4eeff4d740a5884bc4c6310a59fdc2931ac
title: ConnectApi.OrderDeliveryGroupSummaryLookupOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-order-delivery-group-summary-lookup-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-delivery-group-summary-lookup-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2878ff00c422b79f6c88921a86336910c6f72919cb3382bb00296a1405561787
products:
  - Salesforce Platform
---

# ConnectApi.OrderDeliveryGroupSummaryLookupOutput

Order delivery group summary lookup output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the order delivery group summary record.|58.0|
|`deliveryMethod`|[`ConnectApi.OrderDeliveryMethodLookupOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-delivery-method-lookup-output.md)|Delivery method associated with order the delivery group summary.|58.0|
|`fields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.RecordField`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recordfield.md)[ConnectApi.RecordField](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recordfield.md)>|Map of requested order delivery group summary fields.|58.0|
|`id`|String|ID of the order delivery group summary.|58.0|
|`lineItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.OrderSummaryLookupOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-summary-lookup-output.md)>|Line items associated with the order delivery group summary.|58.0|

