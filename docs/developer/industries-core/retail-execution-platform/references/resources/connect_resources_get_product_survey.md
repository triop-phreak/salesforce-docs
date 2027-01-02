---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 332add2810baec45aef8a91b49d419ba6f7869a2cbb01a0633f7942ff031af3b
title: Get Product Survey
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/resources/connect_resources_get_product_survey.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_resources_get_product_survey.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 756e4a23fb6e34fd2d08bf52c16b596cc6ec7cc4f50acc909b9b03a396fd382f
products:
  - Consumer Goods
---
# Get Product Survey

Retrieves all products for a visit resolved from planned products, assortment products, and historical products. Returns each product with its indicators and preset values.

| Property | Value |
| --- | --- |
| Resource | `/connect/industries/retail/visit-execution/product-survey?visitId=<string>&productId=<string>&fields=<string>` |
| Available version | 68.0 |
| Requires Chatter | No |
| HTTP method | `GET` |

## Request Parameters for GET

See the request parameters below.

## Parameters

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`visitId`|String|Specifies the ID of the visit record.|Required|68.0|
|`productId`|String|Specifies the product ID to retrieve. When provided, returns only this product's full indicator set (Single Product Refresh mode). Used when the Lightning Web Component user clicks a product tab that has not yet been loaded into memory.|Optional|68.0|
|`fields`|String|Specifies comma-separated, fully-qualified Product2 or ProductInternalOrgUnit fields to include per product, for example Product2.ProductCode,ProductInternalOrgUnit.LifecyclePhase. The first 5 tokens are honored in the order supplied. Any tokens beyond 5 are ignored. Product2.Name is always included as the product title and does not count against the 5. Values are returned in computedFields, keyed by the same qualified token.|Optional|68.0|

## Response Body for GET

[Product Survey Output](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/responses/connect_responses_product_survey_output.md)
