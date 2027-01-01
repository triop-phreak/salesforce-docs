---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 0e848ee409cdfddca4207109daec621ff7b786c024b771f62f6a86a419c22d17
title: ConnectApi.ZonePage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_zonePage.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_zonePage.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1eb2e7a3756bce2300b9177fcba7a8764dc83bde681cdbd3a2c74999bed24db1
description: Page of zones.
---
# ConnectApi.ZonePage

Page of zones.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| zones | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.Zone](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_zone.htm#apex_connectapi_output_zone "Information about a Chatter Answers zone.")\> | A list of one or more zones. | 29.0 |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 29.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 29.0 |