---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65a61150db3a12ac4381d15e452ad0798324d94ef76562c167c92332bb057256
title: ConnectApi.MCSFolderShareInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-m-c-s-folder-share.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-m-c-s-folder-share.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c1bd8986c1c0b622ac7af085ad7b09eddcbefe99b801132c310d0d5b1901822
products:
  - Salesforce Platform
---

# ConnectApi.MCSFolderShareInput

Target to share a managed content space folder with.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`targetId`|String|ID of the target to share the managed content space folder with.<br/>Supported target IDs are the root folder IDs of workspaces. To get the root folder ID for a space, use the [`getManagedContentSpace(contentSpaceId)`](https://developer.salesforce.com/docs/platform/apex-ref/references/classes/apex-connectapi-managedcontent-static-methods.md#getmanagedcontentspacecontentspaceid) method.|Optional|63.0|

**See Also**  


-   [ConnectApi.MCSFolderShareCollectionUpdateInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-m-c-s-folder-share-collection-update.md)

