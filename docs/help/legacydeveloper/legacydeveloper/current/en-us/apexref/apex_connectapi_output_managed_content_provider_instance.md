---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 9564a4de235ee7dc0ad12f20ae83d088a095293c1602dd108e0716baeb0005f7
title: ConnectApi.ManagedContentProviderInstance
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_provider_instance.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_provider_instance.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15c5200c221404a1cf43e267990b18064d90e9f907cc821d432d1832ea426c6a
description: Information about a managed content provider instance.
---
# ConnectApi.ManagedContentProviderInstance

Information about a managed content provider instance.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| instanceKey | String | Provider instance key. | 65.0 |
| isDefault | Boolean | Specifies whether the instance is the default instance (true) or not (false). | 65.0 |
| isEnabledForSpace | Boolean | Specifies whether the provider instance is enabled for the managed content space (true) or not (false). If there isn't a managed content space context, defaults to false. | 66.0 |
| name | String | Name of the provider instance. | 65.0 |
| providerInstanceId | String | ID of the provider instance. | 65.0 |

#### See Also

- [ConnectApi.ManagedContentProvider](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_provider.htm "Information about a managed content provider.")
- [createManagedContentProvider(providerInstanceInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContent_static_methods.htm#apex_ConnectAPI_ManagedContent_createManagedContentProvider_2 "Create a digital asset management (DAM) provider instance.")
- [updateManagedContentProviderInstance(providerInstanceId, providerInstanceInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContent_static_methods.htm#apex_ConnectAPI_ManagedContent_updateManagedContentProviderInstance_2 "Update a digital asset management (DAM) provider instance.")