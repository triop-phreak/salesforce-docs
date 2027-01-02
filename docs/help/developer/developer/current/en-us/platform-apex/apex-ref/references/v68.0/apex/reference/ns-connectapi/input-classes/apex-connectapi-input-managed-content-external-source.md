---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d82cb7bd52737bf9155f66aff25d71e2f6476ffecdea3c0c0c222140e50616d5
title: ConnectApi.ManagedContentExternalSourceInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-managed-content-external-source.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-managed-content-external-source.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 856086cb8978456b2a2093b22cdf4ed5de8e28446495e4134a00cbad090fe438
products:
  - Salesforce Platform
---
# ConnectApi.ManagedContentExternalSourceInput

Managed content external source.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`providerInstanceId`|String|ID of the associated provider instance.|Optional|68.0|
|`sourceContext`|[`ConnectApi.ConnectManagedContentSourceContext`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectmanagedcontentsourcecontext)|Context of the managed content source.<ul><li>`AgenticContent`</li><li>`DigitalAssetManagerProvider`</li></ul>|Optional|68.0|

**See Also**  


-   [ConnectApi.ManagedContentDocumentInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-managed-content.md)
-   [ConnectApi.ManagedContentVariantUpdateInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-managed-content-variant-update.md)
