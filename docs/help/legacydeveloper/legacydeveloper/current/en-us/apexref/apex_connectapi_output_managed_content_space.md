---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1ba181e207f7e4f0d078f933fa7483377f4c96f8067ec0d29bb0415579444057
title: ConnectApi.ManagedContentSpace
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_space.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_space.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49d68e29991c9396b022a5bd7910f61457b52ef636d9cbc60394e140fd35b335
description: Managed content space.
---
# ConnectApi.ManagedContentSpace

Managed content space.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| apiName | String | API name of the managed content space. | 61.0 |
| createdBy | String | ID of the user who created the managed content space. | 55.0 |
| createdDate | Datetime | Date when the managed content space was created. | 55.0 |
| defaultLanguage | String | Default language of the managed content space. | 55.0 |
| description | String | Description of the managed content space. | 55.0 |
| fullyQualifiedName | String | Fully qualified name of the managed content space. | 63.0 |
| id | String | ID of the managed content space. | 55.0 |
| isEnhancedSpace | Boolean | Specifies whether the space is enhanced (true) or not (false). | 60.0 |
| lastModifiedBy | String | ID of the user who last modified the managed content space. | 55.0 |
| lastModifiedDate | Datetime | Date when the managed content space was last modified. | 55.0 |
| name | String | Name of the managed content space. | 55.0 |
| rootFolderId | String | ID of the root folder of the managed content space. | 55.0 |
| spaceType | [ConnectApi.​ManagedContent​SpaceBase​Type](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_space_base_type.htm "Base type of the managed content space.") | Base type of the managed content space. | 64.0 |

#### See Also

- [getManagedContentSpace(contentSpaceId)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContentSpaces_static_methods.htm#apex_ConnectAPI_ManagedContentSpaces_getManagedContentSpace_2 "Get a managed content space.")
- [patchManagedContentSpace(contentSpaceId, ManagedContentSpaceUpdateInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContentSpaces_static_methods.htm#apex_ConnectAPI_ManagedContentSpaces_patchManagedContentSpace_3 "Update the name or description of a managed content space.")
- [postManagedContentSpace(ManagedContentSpaceInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContentSpaces_static_methods.htm#apex_ConnectAPI_ManagedContentSpaces_postManagedContentSpace_2 "Create a managed content space.")
- [ConnectApi.ManagedContentSpaceCollectionRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_space_collection.htm "Collection of managed content spaces.")