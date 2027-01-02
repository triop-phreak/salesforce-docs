---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df0f6a9d8c12ab81cb1e6b1d8750bd376a0d82967c2a5ca3625bd41a8252d138
title: Get Data Category Groups
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-get-data-category-groups.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-get-data-category-groups.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe7306df62f8dd29bbbd9b402a3baa9f9fc9805bfe008b882c31d2f4728e6f75
products:
  - Salesforce Platform
---

# Get Data Category Groups

Gets the labels and API names of the active data category groups associated with the Knowledge object that are visible to the current user.

This object is available in API version 56.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v56.0/actions/standard/getDataCategoryGroups`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

None

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`dataCategoryGroupInfo`|Apex|An Apex knowledge_bot__DataCategoryGroupInfo record that contains the labels and API names of the data category groups visible to the current user.|

