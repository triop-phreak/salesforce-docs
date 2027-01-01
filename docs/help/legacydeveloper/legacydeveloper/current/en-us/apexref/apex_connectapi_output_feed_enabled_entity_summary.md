---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c79d3e1f0c0d9bba13afc8fae9013200284ce44b2d3741fcd96fb4783e9777c3
title: ConnectApi.FeedEnabledEntity
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_feed_enabled_entity_summary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_enabled_entity_summary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8500075eb735a202b7a13424d5e3e48edf10588810408eda5ed085201ddd878
description: An entity that can have feeds associated with it.
---
# ConnectApi.FeedEnabledEntity

An entity that can have feeds associated with it.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| id | String | The 18-character ID of the record. | 39.0 |
| motif | [ConnectApi.Motif](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_motif.htm#apex_connectapi_output_motif "The motif properties contain URLs for small, medium, and large icons that indicate the Salesforce record type. Common record types are files, users, and groups, but all record types have a set of motif icons. Custom object records use their tab style icon. All icons are available to unauthenticated users so that, for example, you can display the motif icons in an email. The motif can also contain the record type’s base color.") | Small, medium, and large icons indicating the record's type. | 39.0 |
| name | String | The localized name of the record. | 39.0 |
| type | String | The type of the record. | 39.0 |
| url | String | URL to the record. | 39.0 |

#### See Also

- [ConnectApi.ChatterStream](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_stream.htm "A Chatter feed stream.")