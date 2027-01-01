---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 8f843d9a88c80bbd4347c98406229f38633cca30a2289ee65f9c9132492f40ea
title: ConnectApi.ChatterLikePage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_like_page.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_like_page.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: f40b3abc082f11d521d6ef3e0d1b6d9b3e65aeb41333cfb27598efa31140d751
description: Page of Chatter likes.
---
# ConnectApi.ChatterLikePage

Page of Chatter likes.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageToken | Integer | Token identifying the current page. | 28.0 |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 28.0 |
| items | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ChatterLike](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_chatter_like.htm#apex_connectapi_output_chatter_like "Chatter like information.")\> | List of likes. | 32.0 |
| likes | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ChatterLike](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_chatter_like.htm#apex_connectapi_output_chatter_like "Chatter like information.")\> | List of likes. **Important:** As of API version 32.0, use the items property. | 28.0–31.0 |
| nextPageToken | Integer | Token identifying the next page, or null if there isn’t a next page. | 28.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 28.0 |
| previousPageToken | Integer | Token identifying the previous page, or null if there isn’t a previous page. | 28.0 |
| previousPageUrl | String | Connect REST API URL identifying the previous page, or null if there isn’t a previous page. | 28.0 |
| total | Integer | Total number of likes across all pages. | 28.0 |

#### See Also

- [ConnectApi.ChatterLikesCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_chatter_likes_capability.htm "If a feed element has this capability, the context user can like it. Exposes information about existing likes.")
- [ConnectApi.Comment](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_comment.htm "A comment.")