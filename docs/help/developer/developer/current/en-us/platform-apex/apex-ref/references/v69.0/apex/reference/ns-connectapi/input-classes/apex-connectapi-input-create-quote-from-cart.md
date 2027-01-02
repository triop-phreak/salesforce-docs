---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ade8ed36bdea4f17ade59b9759b2e80ae9512b44ca0d073120066bb4f8a88b6a
title: ConnectApi.CreateQuoteFromCartInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-create-quote-from-cart.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-create-quote-from-cart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9afa1626dd555ea51ad9c7f7426c0ff80a82409e10f24bd9fa43da7781d30db7
products:
  - Salesforce Platform
---

# ConnectApi.CreateQuoteFromCartInput

Input representation for creating a quote from a cart.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, String>|Map of standard and custom Quote fields, such as expiration date and buyer email.|Required|66.0|
|`comments`|String|Comments submitted by the buyer when requesting a quote.|Optional|66.0|
|`contextDefinitionName`|String|Context defination name provided by the buyer when requesting a quote.|Optional|66.0|
|`deleteCart`|Boolean|Indicate whether to delete the cart (`true`) or not (`false`) after the quote is created.|Optional|66.0|

**See Also**  


-   [createQuoteFromCart(webstoreId, activeCartOrId, createQuoteFromCartInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-commercecart-static-methods.md#createquotefromcartwebstoreid-activecartorid-createquotefromcartinput)
-   [ConnectApi.CreateQuoteFromCartOutput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-create-quote-from-cart-output.md)

