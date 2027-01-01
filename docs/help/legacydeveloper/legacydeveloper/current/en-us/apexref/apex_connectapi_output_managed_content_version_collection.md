---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 6973ada3cb3fdc986f7c282187406f282ac9c0f8717ab1663f417dbd0b4cee3a
title: ConnectApi.ManagedContentVersionCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_version_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_version_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ece4423340e3c2879b5a7bfa4bff7ee0de65379b52041b5cca17847086029e5
description: Collection of managed content versions.
---
# ConnectApi.ManagedContentVersionCollection

Collection of managed content versions.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 47.0 |
| items | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ManagedContent​Version](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_version.htm "Managed content version.")\> | List of managed content versions. | 47.0 |
| managedContent​Types | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.​ManagedContentType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_type.htm "Managed content type.")\> | Map of managed content types. | 47.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 47.0 |
| total | Integer | Total number of managed content versions. | 47.0 |
| totalTypes | Integer | Total number of managed content types. | 47.0 |