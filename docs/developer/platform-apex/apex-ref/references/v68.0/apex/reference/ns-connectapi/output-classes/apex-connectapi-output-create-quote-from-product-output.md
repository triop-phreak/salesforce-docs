---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ad294e24c0b91911d35a74443fe36dd34bb43e25cda66180254cc2cdca2f9bc
title: ConnectApi.CreateQuoteFromProductOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-create-quote-from-product-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-create-quote-from-product-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 659b5217df2c1d57245a3300ff80576f44d548534ebc353915766cb0bfb5e270
products:
  - Salesforce Platform
---

# ConnectApi.CreateQuoteFromProductOutput

Representation of the response for creating a quote from a product.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.QuoteError`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-quote-error-output.md)>|Detailed error message if the create quote from product operation was unsuccessful.|67.0|
|`quoteId`|String|ID of the quote created upon a successful request.|67.0|

**See Also**  


-   [createQuoteFromProduct(webstoreId, productId, createQuoteFromProductInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-commercequotes-static-methods.md#createquotefromproductwebstoreid-productid-createquotefromproductinput)
-   [ConnectApi.CreateQuoteFromProductInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-create-quote-from-product.md)

