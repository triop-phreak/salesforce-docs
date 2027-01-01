---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: cccf4d3a7ea1773931493975ceae89334333fc78fb2789b8d596d051e61478c7
title: ConnectApi.SocialPostMassApprovalInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_social_post_mass_approval.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_social_post_mass_approval.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2708fce6cad6986491029002e00b7e7d917585edd3036bf2bf83e710dc6f2082
description: List of social post ids and the action to approve or reject publishing them.
---
# ConnectApi.SocialPostMassApprovalInput

List of social post ids and the action to approve or reject publishing them.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| isApproved | Boolean | Specifies whether to approve (true) or reject (false) publishing the social posts. If unspecified, defaults to false. | Optional | 46.0 |
| socialPost​IdList | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<String> | A list of up to 200 social post IDs. | Required | 46.0 |