---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6a0019a02876209566392a54c7dc25f0afb27c23f64e2afc513101061d693ae
title: ConnectApi.ManagedContentVariant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-variant.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-variant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df7654f9eaa2a0865432b60453ae702f84ed28dbca49a07721b5e9691fc45b7b
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentVariant

Managed content variant.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`apiName`|String|API name of the managed content variant.|63.0|
|`contentBody`|Map\<String, Object>|Map of properties of the managed content with their values.|60.0|
|`contentFqn`|String|Fully qualified name (FQN) of the managed content.|64.0|
|`contentKey`|String|Globally unique identifier (GUID) for the managed content.|60.0|
|`contentSpace`|[`ConnectApi.​ManagedContent​SpaceSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-space-summary.md)|Content space of the managed content.|60.0|
|`contentType`|[`ConnectApi.​ManagedContent​TypeSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-type-summary.md)|Type of managed content.|60.0|
|`createdBy`|[`ConnectApi.​ManagedContent​UserSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-user-summary.md)|User who created the managed content variant.|60.0|
|`createdDate`|Datetime|Date when the managed content variant was created.|60.0|
|`deliveryUrls`|List\<[`ConnectApi.​ManagedContent​DeliveryUrlChannel`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-delivery-url-channel.md)>|Delivery channels that produce a public delivery URL for the media (image) content, each paired with its absolute URL. Empty for non-media content types or when no delivery channel can be resolved.|68.0|
|`externalId`|String|External ID of the managed content.|60.0|
|`folder`|[`ConnectApi.​ManagedContent​FolderSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-folder-summary.md)|Folder of the managed content.|60.0|
|`isPublished`|Boolean|Specifies whether the managed content variant is published to a channel (true) or not (false).|60.0|
|`language`|String|Language locale of the managed content.|60.0|
|`lastModifiedBy`|[`ConnectApi.​ManagedContent​UserSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-user-summary.md)|User who last modified the managed content variant.|60.0|
|`lastModifiedDate`|Datetime|Date when the managed content variant was last modified.|60.0|
|`managedContentId`|String|ID of the managed content.|60.0|
|`managedContent​VariantId`|String|ID of the managed content variant.|60.0|
|`managedContent​VersionId`|String|Managed content version ID.|60.0|
|`source`|[`ConnectApi.ConnectManagedContentGenerationSource`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectmanagedcontentgenerationsource)|Source of the managed content.<ul><li>`AI`</li><li>`User`</li></ul>|68.0|
|`status`|[`ConnectApi.​ManagedContent​VariantStatus​Output`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-variant-status.md)|Information about a managed content variant's status in the authoring space.|60.0|
|`title`|String|Title of the managed content.|60.0|
|`urlName`|String|URL name of the managed content.|60.0|

