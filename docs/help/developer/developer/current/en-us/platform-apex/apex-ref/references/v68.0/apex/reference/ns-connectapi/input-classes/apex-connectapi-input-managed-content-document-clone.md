---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ac43e613fb4c9100db92da0598a3a495fc9eb58cf443c7eee0bc88c9f586560
title: ConnectApi.ManagedContentDocumentCloneInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-managed-content-document-clone.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-managed-content-document-clone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa084ea638f6c7f5e8a89789e2d0636b55e32953baa566b98b894ee598f9613f
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentDocumentCloneInput

Managed content clone input.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`apiName`|String|API name of the cloned content.|Optional|61.0|
|`contentSpaceOr​FolderId`|String|ID of the target folder for the cloned content. If unspecified, defaults to the folder of the source content.|Optional|61.0|
|`includeVariants`|Boolean|Specifies whether to include variants (`true`) or not (`false`) when cloning the content. If unspecified, default is `false`.|Optional|61.0|
|`title`|String|Title of the cloned content. If unspecified, “clone of” is appended to the source content’s title.|Optional|61.0|

**See Also**  


-   [cloneManagedContentDocument(contentKeyOrId, ManagedContentCloneInputParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md#clonemanagedcontentdocumentcontentkeyorid-managedcontentcloneinputparam)

