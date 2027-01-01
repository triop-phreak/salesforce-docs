---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: ded3eaf6e41ca0fc6bcf5a9c057f6ca286b22dd074f604f173fe3515c7827428
title: ConnectApi.MCSFolderShareCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_m_c_s_folder_share_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_m_c_s_folder_share_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8fd018d9e367e50c7f7802662255cc6f367916709602050eacebb2e16227771
description: Collection of targets that a managed content space folder is shared with.
---
# ConnectApi.MCSFolderShareCollection

Collection of targets that a managed content space folder is shared with.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| folderId | String | ID of the managed content space folder. | 63.0 |
| shares | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​MCSFolder​Share](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_m_c_s_folder_share.htm "Target that a managed content space folder is shared with.")\> | List of targets that a managed content space folder is shared with. | 63.0 |

#### See Also

- [patchMCSFolderShares(folderId, mcsFolderShareCollectionUpdateInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContent_static_methods.htm#apex_ConnectAPI_ManagedContent_patchMCSFolderShares_2 "Update the targets that a managed content space folder is shared with.")
- [getMCSFolderShares(folderId)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContent_static_methods.htm#apex_ConnectAPI_ManagedContent_getMCSFolderShares_1 "Get targets that a managed content space folder is shared with.")