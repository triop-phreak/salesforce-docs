---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4bfcbbb42b3e8eef9511d087a67e40db648e5b2f79857e48f04b6c88a101a72
title: Get Data Category Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-get-data-category-details.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-get-data-category-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0cdd46d7a73d741e760903d3674d3a59996c95e269f43aabfb552df10f02636
products:
  - Salesforce Platform
---

# Get Data Category Details

Gets the labels and API names for a specified data category associated with the Knowledge object and its child categories.

This object is available in API version 56.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/56.0/actions/standard/getDataCategoryDetails`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`dataCategoryGroupName`|string|The API name of the data category group.|
|`dataCategoryName`|string|The API name of the data category.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`dataCategoryDetailsOutput`|Apex|An Apex knowledge_bot__DataCategoryDetailsOutput record that contains the labels and API names for the data category and its child categories.|

