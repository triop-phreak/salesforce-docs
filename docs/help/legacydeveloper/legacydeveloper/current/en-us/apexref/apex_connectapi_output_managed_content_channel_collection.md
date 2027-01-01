---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 6d1c06b0ce0e3a732a9a40fbef7cabf63600f1d4b57792a260b7796fba790a31
title: ConnectApi.ManagedContentChannelCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_channel_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_channel_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: a64f2e4af44550800e0456d7d525032bce695dc274570da55a2fba98e62f5711
description: Collection of managed content channels.
---
# ConnectApi.ManagedContentChannelCollection

Collection of managed content channels.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| channels | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ManagedContent​Channel](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_channel.htm "Managed content channel.")\> | List of managed content channels. | 48.0–61.0 |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 48.0–61.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 48.0–61.0 |
| previousPageUrl | String | Connect REST API URL identifying the previous page, or null if there isn’t a previous page. | 48.0–61.0 |
| totalChannels | Integer | Total number of managed content channels. | 48.0–61.0 |