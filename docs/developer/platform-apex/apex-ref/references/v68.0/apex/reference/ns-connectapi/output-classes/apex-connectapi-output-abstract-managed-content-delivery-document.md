---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3ece1d659ea47c0ce65756cc404939af658d2a4803ba38153daf7d50901a011
title: ConnectApi.AbstractManagedContentDeliveryDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-abstract-managed-content-delivery-document.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-managed-content-delivery-document.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 974299318ebf49f68d139b3f08fa575a0a0760975b0e48cdc28fb5a38d072ffd
products:
  - Salesforce Platform
---

# ConnectApi.AbstractManagedContentDeliveryDocument

Managed content delivery document.

This class is abstract.

Superclass of:

-   [ConnectApi.ManagedContentDeliveryDocument](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-delivery-document.md)
-   [ConnectApi.ManagedContentDeliveryDocumentSummary](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-delivery-document-summary.md)

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`contentKey`|String|Globally unique identifier (GUID) for the managed content.|55.0|
|`contentType`|[`ConnectApi.​ManagedContent​TypeSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-type-summary.md)|Type of managed content.|55.0|
|`language`|String|Language locale of the managed content.|55.0|
|`managedContentId`|String|ID of the managed content.|55.0|
|`publishedDate`|Datetime|Most recent publish date of the managed content.|55.0|
|`resourceUrl`|String|URL to the single content delivery resource.|55.0|
|`title`|String|Title of the managed content.|55.0|
|`unauthenticatedUrl`|String|Public URL for the managed content.|55.0|
|`urlName`|String|URL name of the managed content.|55.0|

**See Also**  


-   [ConnectApi.ManagedContentDeliveryDocumentCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-delivery-document-collection.md)

