---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c720dd15ce54003afa8b8c0c9b7158c78f2eccd80de476bef755dbc99276e38b
title: ConnectApi.FollowingPage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_following_page.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_following_page.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fcaece0ea389f5afc017c25c94450a93c81bade8f8f2fa2fdee3fa1c3bf2ab6
description: Page of following subscriptions.
---
# ConnectApi.FollowingPage

Page of following subscriptions.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 28.0 |
| following | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.Subscription](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_subscription.htm#apex_connectapi_output_subscription "Subscription.")\> | List of subscriptions. | 28.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 28.0 |
| previousPageUrl | String | Connect REST API URL identifying the previous page, or null if there isn’t a previous page. | 28.0 |
| total | Integer | Total number of records being followed across all pages. | 28.0 |