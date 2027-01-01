---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 5fb332237c3cbb7b91d002abbb33cd7b15bf284aff1aae5ec327de5395743f70
title: ConnectApi.FeedDirectory
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_Feed_directory.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_Feed_directory.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: d31b02a60319d16d4435ee8e6f1eb403aba1d094238b663d67aa2a2dbe651bfe
description: Directory of feeds and favorites.
---
# ConnectApi.FeedDirectory

Directory of feeds and favorites.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| favorites | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.FeedFavorite](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_Feed_Favorite.htm#apex_connectapi_output_Feed_Favorite "Feed favorite.")\> | A list of feed favorites | 30.0 |
| feeds | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.FeedDirectoryItem](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_Feed_directory_item.htm#apex_connectapi_output_Feed_directory_item "Definition of a feed.")\> | A list of feeds | 30.0 |