---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99cb54235c88fd12d2d6eefb6ce7c98318fccf92cf61aab253fbb7051d6eed79
title: Get Assortment Product List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/resources/connect_resources_get_assortment_product_list.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_resources_get_assortment_product_list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 466c56dd3979ab76b95dbc02a4a9cc634a56cbbe36510d195b59c0a6844c5e2d
products:
  - Consumer Goods
---
# Get Assortment Product List

Retrieves assortment products, retail listing modules, and UI configuration settings for a specified assortment and internal organization unit.

| Property | Value |
| --- | --- |
| Resource | `/connect/industries/retail/assortment-product?assortmentId=<string>&internalOrganizationUnitId=<string>` |
| Available version | 68.0 |
| Requires Chatter | No |
| HTTP method | `GET` |

## Request Parameters for GET

See the request parameters below.

## Parameters

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`assortmentId`|String|Stores the ID of the assortment for which to retrieve assortment products.|Required|68.0|
|`internalOrganizationUnitId`|String|Stores the ID of the internal organization unit.|Required|68.0|

## Response Body for GET

[Assortment Product List Output](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/responses/connect_responses_assortment_product_list_output.md)
