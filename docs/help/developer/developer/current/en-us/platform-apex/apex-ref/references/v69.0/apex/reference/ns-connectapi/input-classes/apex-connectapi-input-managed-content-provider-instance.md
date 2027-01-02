---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b564e186e5ddbc20865862b0e6b915bb42af7b13453382c1af6542ccd67abdc1
title: ConnectApi.ManagedContentProviderInstanceInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-managed-content-provider-instance.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-managed-content-provider-instance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8adee44cd90d64105e745c69fa564ff8599814efe35fef20092e1a31e988b487
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentProviderInstanceInput

Create or update a managed content provider instance.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`instanceKey`|String|Provider instance key.|Required to create a provider instance<br/>At least one property is required to update a provider instance.|65.0|
|`isDefault`|Boolean|Specifies whether the instance is the default instance (`true`) or not (`false`).|Required to create a provider instance<br/>At least one property is required to update a provider instance.|65.0|
|`name`|String|Name of the provider instance.|Required to create a provider instance<br/>At least one property is required to update a provider instance.|65.0|
|`providerLightning​ComponentId`|String|ID of the provider lightning component.|Required to create a provider instance<br/>This property isn’t supported for updating a provider instance.|65.0|

**See Also**  


-   [updateManagedContentProviderInstance(providerInstanceId, providerInstanceInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md#updatemanagedcontentproviderinstanceproviderinstanceid-providerinstanceinput)
-   [createManagedContentProvider(providerInstanceInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md#createmanagedcontentproviderproviderinstanceinput)

