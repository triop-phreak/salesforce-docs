---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd64c3874eec784a49e01fff0b1c967daa0da3992231435d9a5059f3586d12dd
title: ConnectApi.ManagedContentProviderCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-provider-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-provider-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4794193e48fa791c7a0293081ed11659dd2489301e3dcee63435e4719d455c65
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentProviderCollection

Collection of managed content providers.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`contentSpaceId`|String|ID of the managed content space, if provided. Otherwise, `null`.|66.0|
|`currentPageUrl`|String|URL to the current page of managed content providers.|65.0|
|`nextPageUrl`|String|URL to the next page of managed content providers.|65.0|
|`providers`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ManagedContent​Provider`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-provider.md)>|Managed content providers.|65.0|
|`total`|Integer|Total number of managed content providers.|65.0|

**See Also**  


-   [getManagedContentProviders()](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md#getmanagedcontentproviders)
-   [getManagedContentProvidersForSpace(contentSpaceId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md#getmanagedcontentprovidersforspacecontentspaceid)

