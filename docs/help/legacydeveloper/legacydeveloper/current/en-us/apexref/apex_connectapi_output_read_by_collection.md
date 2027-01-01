---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 50d6373b550da910f7f93dc089bc018cab4855c0fea5d4889243c745ea6f756f
title: ConnectApi.ReadByPage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_read_by_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_read_by_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 522714ca071241cd6d5184f43e1c35327c59d9fb54a8229f84064224caebaee3
description: A collection of information about who read the feed element and when.
---
# ConnectApi.ReadByPage

A collection of information about who read the feed element and when.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageToken | String | Token identifying the current page. | 40.0 |
| currentPageUrl | String | Connect REST API URL identifying the current page. The default is 25 items per page. | 40.0 |
| items | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ReadBy](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_read_by.htm#apex_connectapi_output_read_by "Information about who read the feed element and when.")\> | Collection of read-by information, including users and when they last read the feed element. | 40.0 |
| nextPageToken | String | Token identifying the next page, or null if there isn’t a next page. | 40.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 40.0 |
| previousPageToken | String | Reserved for future use. | 40.0 |
| previousPageUrl | String | Reserved for future use. | 40.0 |
| total | Integer | Total number of users who read the feed element. This count appears in the UI under feed posts in private and unlisted Chatter groups as the “seen by” number, for example, “Seen by 48.” | 40.0 |

#### See Also

- [ConnectApi.ReadByCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_read_by_capability.htm "If a feed element has this capability, the context user can mark it as read.")