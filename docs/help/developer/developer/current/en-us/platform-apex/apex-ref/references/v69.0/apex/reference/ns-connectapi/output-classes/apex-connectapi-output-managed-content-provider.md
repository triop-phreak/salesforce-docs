---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8220323362c940cf05a77ac56b575466567afbdb610029a221630d7344c46eb7
title: ConnectApi.ManagedContentProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-provider.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-provider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 456a971d8ff560b7e12e9c6baa50eaaf53c653f53a4efb7ce18882e3122ed47e
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentProvider

Information about a managed content provider.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`componentDefinition`|String|Provider lightning component definition.|65.0|
|`icon`|String|Icon of the dropdown menu item.|65.0|
|`label`|String|Label of the dropdown menu item.|65.0|
|`providerId`|String|ID of the provider.|65.0|
|`providerInstances`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ManagedContent​ProviderInstance`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-provider-instance.md)>|Instances of the provider.|65.0|
|`providerLightning​ComponentId`|String|ID of the dropdown menu item.|65.0|
|`type`|[`ConnectApi.ConnectManagedContentProviderType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectmanagedcontentprovidertype)|Type of managed content provider. Values are:<ul><li>`DigitalAssetManager`</li></ul>|65.0|

**See Also**  


-   [ConnectApi.ManagedContentProviderCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-provider-collection.md)

