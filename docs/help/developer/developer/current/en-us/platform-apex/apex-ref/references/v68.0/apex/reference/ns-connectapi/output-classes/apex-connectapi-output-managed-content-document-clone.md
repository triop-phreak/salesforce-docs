---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cdf610a86a21fe7d8a823d702f16270ab8b302957940013f11cf6f4c06141fa2
title: ConnectApi.ManagedContentDocumentClone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-document-clone.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-document-clone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e49dca6d02f16563a636642b2db949c7625d5e0aa9888261dd57a7c8daad8de
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentDocumentClone

Managed content document clone.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`apiName`|String|API name of the cloned content.|61.0|
|`cloneStatus`|[`ConnectApi.​ManagedContent​CloneStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-clone-status.md)|Status of the cloned content.|61.0|
|`contentKey`|String|Globally unique identifier (GUID) for the cloned content.|61.0|
|`errorMessage`|String|Error message if the primary variant failed to clone.|61.0|
|`failedVariants`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ManagedContent​FailedVariants`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-failed-variants.md)>|Information about failed cloned variants if cloning was partially successful.|61.0|
|`folder`|[`ConnectApi.​ManagedContent​FolderSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-folder-summary.md)|Folder of the cloned content.|61.0|
|`managedContentId`|String|ID of the cloned content in the authoring workspace.|61.0|
|`resourceURL`|String|Resource URL of the cloned content.|61.0|
|`sourceContentKey​OrId`|String|ID or content key of the source managed content in the authoring workspace.|61.0|
|`title`|String|Title of cloned content.|61.0|
|`variants`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ManagedContent​ClonedVariants`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-cloned-variant.md)>|List of cloned variants.|61.0|

**See Also**  


-   [cloneManagedContentDocument(contentKeyOrId, ManagedContentCloneInputParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md#clonemanagedcontentdocumentcontentkeyorid-managedcontentcloneinputparam)

