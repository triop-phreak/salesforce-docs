---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 535eb6c1718dd721d02e91f93bf87afb6bb270034f5e64d580c45ca6d2c0dc17
title: ConnectApi.CreateQuoteFromProductInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-create-quote-from-product.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-create-quote-from-product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a58b0c461b4d11348765b1c327a8816b441d6444f0816db1211cce508ad000ef
products:
  - Salesforce Platform
---

# ConnectApi.CreateQuoteFromProductInput

Input representation for creating a quote from a product.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, String>|Key-value pairs for quote entity fields, including both standard and custom fields, used to set additional quote properties during creation.|Required|67.0|
|`comments`|String|Buyer-provided comments when requesting a quote, including special requests, bulk pricing inquiries, or additional notes.|Optional|67.0|
|`contextDefinitionName`|String|Context definition name for Revenue Cloud (RLM) when requesting a quote.|Optional|67.0|
|`quantity`|String|Quantity of the product to include in the quote.|Required|67.0|

**See Also**  


-   [createQuoteFromProduct(webstoreId, productId, createQuoteFromProductInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-commercequotes-static-methods.md#createquotefromproductwebstoreid-productid-createquotefromproductinput)
-   [ConnectApi.CreateQuoteFromProductOutput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-create-quote-from-product-output.md)

