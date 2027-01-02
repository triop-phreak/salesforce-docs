---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba87d7143f3c446e3a561a63a99175a548499f24b39536cb6032094a5fd6dcf9
title: ConnectApi.CartFromQuoteOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cart-from-quote-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-from-quote-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84ec658ff95f538dceb7486957fcfc4d85722717afc00e795b17c33c7b37a9d6
products:
  - Salesforce Platform
---

# ConnectApi.CartFromQuoteOutput

Representation of the response for creating a cart from a quote.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`cartId`|String|ID of the cart created from the quote.|67.0|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`​ConnectApi.QuoteError`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-quote-error-output.md)>|Detailed error message if the create cart from a quote operation was unsuccessful.|67.0|

