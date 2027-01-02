---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa91df916b5e7e5176b0cf2e1e2f520bf84fd1c8ac6a10e5e312a9d3a594b705
title: ConnectApi.CommerceQuoteDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-commerce-quote-detail.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-commerce-quote-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da341739570319e242fa021e296b7e13919da8dcf92c3dcd0d383adca9c8ca33
products:
  - Salesforce Platform
---

# ConnectApi.CommerceQuoteDetail

Representation of quote details response.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)>|Detailed error message if the operation was unsuccessful.|66.0|
|`fields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.RecordFieldRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recordfield.md)>|Record field containing the quote field details.|66.0|
|`id`|String|ID of the quote.|66.0|
|`lineItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.CommerceQuoteLineItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-commerce-quote-line-item.md)>|List of quote line items.|66.0|
|`notes`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.CommerceNote`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-commerce-note.md)>|List of notes exchanged between the buyer and the sales representative.|66.0|
|`quoteNumber`|String|Quote reference number of the quote.|66.0|
|`status`|String|Status of the quote.|66.0|

**See Also**  


-   [getQuoteDetail(webstoreId, quoteId, effectiveAccountId, fields)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-commercequotes-static-methods.md#getquotedetailwebstoreid-quoteid-effectiveaccountid-fields)

