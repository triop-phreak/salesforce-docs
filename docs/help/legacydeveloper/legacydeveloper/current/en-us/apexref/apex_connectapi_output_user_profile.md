---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a579905ba6214c3ff42deda6cc5744a048e2105a74e4558f4e34ef7afd71e0ef
title: ConnectApi.UserProfile
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_user_profile.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_profile.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88585e05e15a73cf2c37effbe17be441e8aa1dc8a1ecdb9012d60d4bf160ba88
description: Details necessary to render a view of a user profile.
---
# ConnectApi.UserProfile

Details necessary to render a view of a user profile.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| capabilities | [ConnectApi.UserCapabilities](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_capabilities.htm "Capabilities associated with a user profile.") | The context user’s capabilities specific to the subject user’s profile. | 29.0 |
| id | String | The ID of the user attached to the profile. | 29.0 |
| tabs | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.UserProfileTab](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_profile_tab.htm#apex_connectapi_output_user_profile_tab "Information about a profile tab.")\> | The tabs visible to the context user specific to the subject user’s profile. | 29.0 |
| url | String | The URL of the user’s profile. | 29.0 |
| userDetail | [ConnectApi.UserDetail](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_detail.htm "Details about a user in an org.") | The details about the user attached to the profile. | 29.0 |