---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06db5a0bbff93d3ff07947a1d85167338c63084612de9b453f86574c1d7348d3
title: ConnectApi.ManagedContentDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-document.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-document.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81388b4d724b69ee8a135a89033bcd5716579c954146c920019868069f784402
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentDocument

Information about a piece of managed content in an authoring space.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`apiName`|String|API name of the managed content.|61.0|
|`contentBody`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, Object>|Map of properties of the managed content with their values.|60.0|
|`contentFqn`|String|Fully qualified name (FQN) of the managed content.|64.0|
|`contentKey`|String|Globally unique identifier (GUID) for the managed content.|60.0|
|`contentSpace`|[`ConnectApi.​ManagedContent​SpaceSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-space-summary.md)|Content space of the managed content.|60.0|
|`contentType`|[`ConnectApi.​ManagedContent​TypeSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-type-summary.md)|Type of managed content.|60.0|
|`contentVersion`|Integer|Content version of the managed content.|66.0|
|`createdBy`|[`ConnectApi.​ManagedContent​UserSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-user-summary.md)|User who created the managed content.|60.0|
|`createdDate`|Datetime|Date when the managed content was created.|60.0|
|`externalId`|String|External ID of the managed content.|60.0|
|`folder`|[`ConnectApi.​ManagedContent​FolderSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-folder-summary.md)|Folder of the managed content.|60.0|
|`isPublished`|Boolean|Specifies whether the managed content variant is published to a channel (`true`) or not (`false`).|60.0|
|`language`|String|Language locale of the managed content.|60.0|
|`lastModifiedBy`|[`ConnectApi.​ManagedContent​UserSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-user-summary.md)|User who last modified the managed content.|60.0|
|`lastModifiedDate`|Datetime|Date when the managed content was last modified.|60.0|
|`managedContentId`|String|ID of the managed content.|60.0|
|`managedContent​VariantId`|String|Managed content variant ID.|60.0|
|`managedContent​VersionId`|String|Managed content version ID.|60.0|
|`source`|[`ConnectApi.ConnectManagedContentGenerationSource`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectmanagedcontentgenerationsource)|Source of the managed content.<ul><li>`AI`</li><li>`User`</li></ul>|68.0|
|`status`|[`ConnectApi.​ManagedContent​VariantStatus​Output`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-variant-status.md)|Status of the managed content variant.|60.0|
|`title`|String|Title of the managed content.|60.0|
|`urlName`|String|URL name of the managed content.|60.0|
|`variantVersion`|Integer|Variant version of the managed content.|66.0|
|`versionNumber`|String|Version number of the managed content. In version 66.0 and later, use `contentVersion` and `variantVersion` for version information.|60.0–65.0|

**See Also**  


-   [getManagedContentSingleItemContent(contentSpaceId, contentTypeFQN)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md#getmanagedcontentsingleitemcontentcontentspaceid-contenttypefqn)

