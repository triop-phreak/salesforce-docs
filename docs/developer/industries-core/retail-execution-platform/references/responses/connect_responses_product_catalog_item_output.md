---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53b352606edac2f13611899aeddcc6fca453cb0d7b3e805c7cdc089291f63c6c
title: Product Catalog Item Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_product_catalog_item_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_product_catalog_item_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c17af3cb79ab6a2f4d4080ac8a9a83199a7f36081b3e05c89aa82e8d7d64bb28
products:
  - Consumer Goods
---
# Product Catalog Item Output

Represents an eligible product that can be added to the visit's product survey.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`productId`|String|Stores the product ID.|68.0|
|`category`|String|Stores the top-level product category.|68.0|
|`computedFields`|Object|Contains configured product-field values, keyed by the fully-qualified token supplied in the fields parameter—either a Product2 field (for example Product2.ProductCode) or a ProductInternalOrgUnit field (for example ProductInternalOrgUnit.LifecyclePhase). Values are the field value as a string. This field includes only the tokens the caller requested and only those with a non-null value. Empty or inaccessible fields are omitted. Product2.Name is always present as the product title. At most 6 entries are returned: 5 configurable fields plus the mandatory Product2.Name.|68.0|
