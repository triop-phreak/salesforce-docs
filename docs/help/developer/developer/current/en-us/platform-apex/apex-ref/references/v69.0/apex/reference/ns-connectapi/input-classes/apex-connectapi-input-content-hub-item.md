---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e8e0ebddcb23ce7e2a80255cf9fcd89162b1d0e38e12cac6b9424f442a7b14b
title: ConnectApi.ContentHubItemInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-content-hub-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-content-hub-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a26cf364a5e01f9972498a518937c9565996ef54829c51b75c082d0d31df2e4d
products:
  - Salesforce Platform
---

# ConnectApi.ContentHubItemInput

Item type ID and fields of the item type.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`fields`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ContentHub​FieldValue​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-content-hub-field-value.md#connectapicontenthubfieldvalueinput)>|List of fields for the item.|Required to create a SharePoint file in a repository because the file name is required; otherwise optional|39.0|
|`itemTypeId`|String|ID of the item type, such as `L3NpdGVzL0FDRVRfRklMRUNPTk5FQ1RfSU5U:​5f33e0f4-b33c-4127-b9e4-dd5a73dd2f1b:​0c847e7c-d4a2-4136-bfda-c468fae2d087:0x0101`.<br/>To get the `itemTypeId`, use one of the [`getAllowedItemTypes()`](https://developer.salesforce.com/docs/platform/apex-ref/references/classes/apex-connectapi-contenthub-static-methods.md#getalloweditemtypesrepositoryid-repositoryfolderid) methods.|Required to create a file in a repository|39.0|

