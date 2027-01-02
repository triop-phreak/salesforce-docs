---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2f254c03f905fdc9eba91862ebfdc4c3225320f39a20bf26272749958016cda
title: Get Product Internal Organization Unit List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/resources/connect_resources_get_product_iou_list.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_resources_get_product_iou_list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88af9e86387c2e9e79a6a752c4a3131d6f314a2eb2dd4203924153b71382f5b1
products:
  - Consumer Goods
---
# Get Product Internal Organization Unit List

Retrieves the list of product internal organization unit records for a given internal organization unit.

| Property | Value |
| --- | --- |
| Resource | `/connect/industries/visit/product-internal-organization-unit-list?fields=<string>&internalOrganizationUnitId=<string>` |
| Available version | 68.0 |
| Requires Chatter | No |
| HTTP method | `GET` |

## Request Parameters for GET

See the request parameters below.

## Parameters

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`fields`|String|Specifies the fields to retrieve from the product or product internal organization unit records.|Required|68.0|
|`internalOrganizationUnitId`|String|Identifies the internal organization unit for which product retrieval is required.|Required|68.0|
|`filters`|String|Specifies filter criteria for the product internal organization unit list query.|Optional|68.0|
|`filterValuesByField`|Object|Associates each filter field name with its corresponding filter value.|Optional|68.0|

## Response Body for GET

[Product Internal Organization Unit List](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/responses/connect_responses_product_internal_organization_unit_list_output.md)
