---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c9bb45e998c288920118d4219ad4b510b3c0da3e3f4f1b41451608e857370d3f
title: ConnectApi.ManagedContentProviderCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_provider_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_provider_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e85fa88ae595bf54a0b9fbc3b8702db3e8f6ca1de031cc5176c9a7d5f7b376e
description: Collection of managed content providers.
---
# ConnectApi.ManagedContentProviderCollection

Collection of managed content providers.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| contentSpaceId | String | ID of the managed content space, if provided. Otherwise, null. | 66.0 |
| currentPageUrl | String | URL to the current page of managed content providers. | 65.0 |
| nextPageUrl | String | URL to the next page of managed content providers. | 65.0 |
| providers | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ManagedContent​Provider](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_provider.htm "Information about a managed content provider.")\> | Managed content providers. | 65.0 |
| total | Integer | Total number of managed content providers. | 65.0 |

#### See Also

- [getManagedContentProviders()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContent_static_methods.htm#apex_ConnectAPI_ManagedContent_getManagedContentProviders_1 "Get digital asset management (DAM) providers.")
- [getManagedContentProvidersForSpace(contentSpaceId)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContent_static_methods.htm#apex_ConnectAPI_ManagedContent_getManagedContentProvidersForSpace_2 "Get digital asset management (DAM) providers for a managed content space.")