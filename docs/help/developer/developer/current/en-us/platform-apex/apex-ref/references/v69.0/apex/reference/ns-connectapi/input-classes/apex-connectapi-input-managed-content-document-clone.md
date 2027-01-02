---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92895cd062d6904bae8e3d4e6ffd2e335faf1fce1af45ed3d9c8bb69a239e745
title: ConnectApi.ManagedContentDocumentCloneInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-managed-content-document-clone.md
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

