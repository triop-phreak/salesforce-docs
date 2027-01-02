---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b133abd3b3104129dc99e64645348238c6d1aaff1aceadeb80eb4a3bd48db16
title: ConnectApi.CommerceQuoteLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-commerce-quote-line-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-commerce-quote-line-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5cfaf0866d2b07d1dd8290540175eae25a5719f9a184200777e4f397513c8b0
products:
  - Salesforce Platform
---

# ConnectApi.CommerceQuoteLineItem

Representation of the quote line item summary lookup.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`fields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.RecordFieldRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recordfield.md)>|Record field containing the quote line item details.|66.0|
|`id`|String|ID of the quote line item.|66.0|
|`product`|[`ConnectApi.BuyerProductSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-buyer-product-summary.md)|Details of buyer's product summary for the line item.|66.0|

