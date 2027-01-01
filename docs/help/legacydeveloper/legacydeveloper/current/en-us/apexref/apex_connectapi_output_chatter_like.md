---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 55e128615950ce2fbdc4950a61978332fe912c093a332705b81ae4f36c3ee62f
title: ConnectApi.ChatterLike
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_chatter_like.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_chatter_like.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32c4668ba2b52cd3e16afb53dc242ac1dffeed490d63c12c833927c05d3e78c5
description: Chatter like information.
---
# ConnectApi.ChatterLike

Chatter like information.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| id | String | Like’s 18-character ID | 28.0 |
| likedItem | [ConnectApi.​Reference](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_reference.htm "Reference to a record.") | A reference to the liked comment or feed element. | 28.0 |
| url | String | Like’s Connect REST API URL | 28.0 |
| user | [ConnectApi.​User​Summary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_summary.htm "User summary.") | Like’s creator | 28.0 |

#### See Also

- [ConnectApi.ChatterLikePage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_like_page.htm "Page of Chatter likes.")