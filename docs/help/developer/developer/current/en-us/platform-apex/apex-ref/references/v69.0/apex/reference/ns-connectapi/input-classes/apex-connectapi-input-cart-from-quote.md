---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a1859e96509a4cc01cb3de8f7de425b5f99209650e8d608ed6c95ae345e703b
title: ConnectApi.CartFromQuoteInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cart-from-quote.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cart-from-quote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15307d0e2a786f4691343cc015a748245b6cced26b66d93bf5e66e2054f4c375
products:
  - Salesforce Platform
---

# ConnectApi.CartFromQuoteInput

Input representation for creating a cart from a quote.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`operationType`|String|Operation type for creating a cart from a quote. <br/>Valid values:<br/><ul><li>`CONVERT_TO_CART`—Create a cart from a quote only when its status is `Approved` or `Accepted`.<br/>When the user completes checkout by converting the quote to a cart, the method sets the `QuoteId` field on the [Order](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_order.htm) object using the quote ID.</li><li>`DUPLICATE_TO_CART`—Duplicate the quote to a cart.</li></ul>|Required|67.0|

**See Also**  


-   [createCartFromQuote(webstoreId, quoteId, cartFromQuoteInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-commercecart-static-methods.md#createcartfromquotewebstoreid-quoteid-cartfromquoteinput)
-   [ConnectApi.CartFromQuoteOutput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-cart-from-quote-output.md)

