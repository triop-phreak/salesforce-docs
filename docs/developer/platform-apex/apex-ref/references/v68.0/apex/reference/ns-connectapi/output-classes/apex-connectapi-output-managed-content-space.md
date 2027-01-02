---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf3741fcc1e4b0ed949de0d365f87b0f8b16ea27cb9139b15bcad43501278812
title: ConnectApi.ManagedContentSpace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-space.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-space.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c57aa19c56d8f9f7868687014ffbf67cc259d80d2f5d82dd05880a6bf50d703
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentSpace

Managed content space.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`apiName`|String|API name of the managed content space.|61.0|
|`createdBy`|String|ID of the user who created the managed content space.|55.0|
|`createdDate`|Datetime|Date when the managed content space was created.|55.0|
|`defaultLanguage`|String|Default language of the managed content space.|55.0|
|`description`|String|Description of the managed content space.|55.0|
|`fullyQualifiedName`|String|Fully qualified name of the managed content space.|63.0|
|`id`|String|ID of the managed content space.|55.0|
|`isEnhancedSpace`|Boolean|Specifies whether the space is enhanced (`true`) or not (`false`).|60.0|
|`lastModifiedBy`|String|ID of the user who last modified the managed content space.|55.0|
|`lastModifiedDate`|Datetime|Date when the managed content space was last modified.|55.0|
|`name`|String|Name of the managed content space.|55.0|
|`rootFolderId`|String|ID of the root folder of the managed content space.|55.0|
|`spaceType`|[`ConnectApi.​ManagedContent​SpaceBase​Type`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-space-base-type.md)|Base type of the managed content space.|64.0|

**See Also**  


-   [getManagedContentSpace(contentSpaceId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontentspaces-static-methods.md#getmanagedcontentspacecontentspaceid)
-   [patchManagedContentSpace(contentSpaceId, ManagedContentSpaceUpdateInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontentspaces-static-methods.md#patchmanagedcontentspacecontentspaceid-managedcontentspaceupdateinput)
-   [postManagedContentSpace(ManagedContentSpaceInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontentspaces-static-methods.md#postmanagedcontentspacemanagedcontentspaceinput)
-   [ConnectApi.ManagedContentSpaceCollectionRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-space-collection.md)

