---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc14509ba901bc9d6f3c3130c4e59614e17946d635d9ae6fac1fead41cb5bddf
title: ConnectApi.ManagedContentVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-version.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c923f5b231a8f19c185bcbcd709132d8d3bc7059b0b940311640daafb14b187f
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentVersion

Managed content version.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`associations`|[`ConnectApi.​ManagedContent​Associations`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-associations.md)|Content topics associated with the managed content.|47.0|
|`contentKey`|String|Content key of the managed content.|51.0|
|`contentNodes`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​ManagedContent​NodeValue`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-node-value.md)>|Map of content nodes.|47.0|
|`contentUrlName`|String|Content URL name of the managed content version.|48.0|
|`language`|String|Language of the managed content version.|48.0|
|`managedContentId`|String|ID of the managed content.|47.0|
|`publishedDate`|Datetime|Date when the managed content version was last published.|47.0|
|`title`|String|Title of the managed content version.|47.0|
|`type`|String|Type of managed content version.|47.0|
|`typeLabel`|String|Type label of the managed content type.|47.0|
|`unauthenticatedUrl`|String|Unauthenticated delivery URL.|50.0|

**See Also**  


-   [ConnectApi.ManagedContentVersionCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-version-collection.md)

