---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 054132a51685a9802a010df90555317728a698ecec9aca708e642d6013b184c0
title: ConnectApi.ManagedContentProviderInstance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-provider-instance.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-provider-instance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae87b185dcb63ac0334ebf1aad721e6c063c2f7b04ef49ca239830f0ec4c69f9
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentProviderInstance

Information about a managed content provider instance.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`instanceKey`|String|Provider instance key.|65.0|
|`isDefault`|Boolean|Specifies whether the instance is the default instance (`true`) or not (`false`).|65.0|
|`isEnabledForSpace`|Boolean|Specifies whether the provider instance is enabled for the managed content space (`true`) or not (`false`). If there isn't a managed content space context, defaults to `false`.|66.0|
|`name`|String|Name of the provider instance.|65.0|
|`providerInstanceId`|String|ID of the provider instance.|65.0|

**See Also**  


-   [ConnectApi.ManagedContentProvider](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-provider.md)
-   [createManagedContentProvider(providerInstanceInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md#createmanagedcontentproviderproviderinstanceinput)
-   [updateManagedContentProviderInstance(providerInstanceId, providerInstanceInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md#updatemanagedcontentproviderinstanceproviderinstanceid-providerinstanceinput)

