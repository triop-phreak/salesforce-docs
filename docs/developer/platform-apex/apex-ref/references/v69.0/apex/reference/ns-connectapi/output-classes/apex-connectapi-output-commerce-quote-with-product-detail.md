---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d657f89e5b8fdbb6f45fe2800ec2a25026e09e86f8c4c1447847d41acaedcfff
title: ConnectApi.CommerceQuoteWithProductDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-commerce-quote-with-product-detail.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-commerce-quote-with-product-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48be3d9e769abb8b58fe5039cd90fd5ddcbb1b2d10c2ecd50274b268977a9ca9
products:
  - Salesforce Platform
---

# ConnectApi.CommerceQuoteWithProductDetail

Representation for Quote basic details

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`fields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.RecordFieldRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recordfield.md)>|Record field containing the quote record details.|66.0|
|`id`|String|ID of the quote.|66.0|
|`products`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.BuyerProductSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-buyer-product-summary.md)>|Buyer's product summary details for the line item.|66.0|
|`quoteNumber`|String|Quote reference number of the quote.|66.0|
|`status`|String|Status of the quote.|66.0|

