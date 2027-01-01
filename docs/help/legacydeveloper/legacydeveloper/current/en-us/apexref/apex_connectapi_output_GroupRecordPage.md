---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 2f7ffb1a553c02571c9b07b79393e833a84d31289eec70618aabc65e1e0218f2
title: ConnectApi.GroupRecordPage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_GroupRecordPage.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_GroupRecordPage.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5e0bf42d954fc9bd7451f04c925804490722b745fb224c3dad81a3d1a3f1095
description: A paginated list of ConnectApi.GroupRecord objects.
---
# ConnectApi.GroupRecordPage

A paginated list of ConnectApi.GroupRecord objects.

| Property | Type | Description | Available Version |
| --- | --- | --- | --- |
| current​PageUrl | String | Connect REST API URL identifying the current page. | 33.0 |
| next​PageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 33.0 |
| previous​PageUrl | String | Connect REST API URL identifying the previous page, or null if there isn’t a previous page. | 33.0 |
| records | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.GroupRecord](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_GroupRecord.htm#apex_connectapi_output_GroupRecord "A record associated with a group.")\> | List of records on the current page. | 33.0 |
| total​Record​Count | Integer | Total number of records associated with the group. | 33.0 |