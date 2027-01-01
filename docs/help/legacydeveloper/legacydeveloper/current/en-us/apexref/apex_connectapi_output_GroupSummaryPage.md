---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c9efc2546562bea438ab73a4c4539a38e55b4cdfaf90349a5ce2e6558cd8f273
title: ConnectApi.ChatterGroupSummaryPage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_GroupSummaryPage.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_GroupSummaryPage.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 523d2b9df1e25ec13f7753601465546ee432598b614967bfe605ef8742340621
description: Page of group summaries.
---
# ConnectApi.ChatterGroupSummaryPage

Page of group summaries.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 29.0 |
| groups | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ChatterGroupSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_GroupSummary.htm#apex_connectapi_output_GroupSummary "Chatter group summary.")\> | List of group summary objects. | 29.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 29.0 |
| previousPageUrl | String | Connect REST API URL identifying the previous page, or null if there isn’t a previous page. | 29.0 |