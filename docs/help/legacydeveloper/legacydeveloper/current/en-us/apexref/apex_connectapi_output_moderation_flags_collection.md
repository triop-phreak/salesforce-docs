---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 29172d5dfabf1846e3349afcf933bbd3fd291cce3024d80d5e4b1dc0e115f89c
title: ConnectApi.ModerationFlagsCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_moderation_flags_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_moderation_flags_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83cc2b3990bc522da5645e8e1acc43cbbd66e662cc1cd6d0231c4665416e02fa
description: A collection of flags on a feed item, comment, or file.
---
# ConnectApi.ModerationFlagsCollection

A collection of flags on a feed item, comment, or file.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageToken | String | Token identifying the current page. | 40.0 |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 40.0 |
| flags | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ModerationFlag​ItemDetail](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_moderation_flag_item.htm#apex_connectapi_output_moderation_flag_item "Flag details on a feed item, comment, or file.")\> | List of flag details. | 40.0 |
| nextPageToken | String | Token identifying the next page, or null if there isn’t a next page. | 40.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 40.0 |
| pageSize | Integer | Number of items per page. | 40.0 |

#### See Also

- [ConnectApi.ModerationFlags](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_moderationFlags.htm "Information about the moderation flags on a feed item, comment, or file.")