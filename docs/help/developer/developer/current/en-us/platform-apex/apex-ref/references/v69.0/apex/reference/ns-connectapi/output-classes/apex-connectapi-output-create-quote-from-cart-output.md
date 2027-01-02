---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6bb4716af2ac4c48599ec670062b42579be5550b021baad421674345cb1d5af
title: ConnectApi.CreateQuoteFromCartOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-create-quote-from-cart-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-create-quote-from-cart-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ceaa7d62ca7b6ce5af2d8f48b6c1a02588eb0b186f420c5ef82931074a5bd657
products:
  - Salesforce Platform
---

# ConnectApi.CreateQuoteFromCartOutput

Representation of the response for creating a quote from a cart.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`​ConnectApi.QuoteError`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-quote-error-output.md)>|Detailed error message if the create quote from a cart operation was unsuccessful.|66.0|
|`quoteId`|String|ID of the quote created from the cart.|66.0|

**See Also**  


-   [createQuoteFromCart(webstoreId, activeCartOrId, createQuoteFromCartInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-commercecart-static-methods.md#createquotefromcartwebstoreid-activecartorid-createquotefromcartinput)
-   [ConnectApi.CreateQuoteFromCartInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-create-quote-from-cart.md)

