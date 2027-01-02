---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 539d49134cbb9dc3d1d03bea55956523541b16a27a012218dfa8ed79b1ae92f2
title: Delete Assortment Product UI Config
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/resources/connect_resources_delete_assortment_prodt_ui_config.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_resources_delete_assortment_prodt_ui_config.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a3667c303aebcfdb49919267238997d8f41eece687279de3647f6c4f9ac7945
products:
  - Consumer Goods
---
# Delete Assortment Product UI Config

Deletes an Assortment Product UI Configuration record by ID.

| Property | Value |
| --- | --- |
| Resource | `/connect/industries/retail/assortment-product-ui-config/<recordId>` |
| Available version | 68.0 |
| Requires Chatter | No |
| HTTP method | `DELETE` |

## Request Parameters for DELETE

See the request parameters below.

## Parameters

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`recordId`|String|The record ID to delete.|Required|68.0|

## Response Body for DELETE

Success (200), no response body.
