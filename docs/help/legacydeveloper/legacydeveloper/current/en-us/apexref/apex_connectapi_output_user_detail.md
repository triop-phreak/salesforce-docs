---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c70ef5dd444ef33f9894d2a82ea74d2e81c259977a27c189efa4472861d75198
title: ConnectApi.UserDetail
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_user_detail.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_detail.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e94135ab50db03a206d8c4dac3b68cf319ff730688e1e827fa78985e1bf4ca7b
description: Details about a user in an org.
---
# ConnectApi.UserDetail

Details about a user in an org.

Subclass of [ConnectApi.User](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_User.htm "User.").

If the context user doesn’t have permission to see a property, its value is set to null.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| aboutMe | String | Text from user's profile. | 28.0 |
| address | [ConnectApi.Address](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_address.htm "Address.") | User’s address. | 28.0 |
| bannerPhoto | [ConnectApi.BannerPhoto](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_banner_photo.htm "A banner photo.") | User’s banner photo. | 36.0 |
| chatterActivity | [ConnectApi.ChatterActivity](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_chatter_activity.htm "Chatter activity.") | Chatter activity statistics. | 28.0 |
| chatterInfluence | [ConnectApi.GlobalInfluence](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_Chatter_Influence.htm "Chatter influence.") | User’s influence rank. | 28.0 |
| email | String | User's email address. | 28.0 |
| followersCount | Integer | Number of users following this user. | 28.0 |
| followingCounts | [ConnectApi.FollowingCounts](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_followingCounts.htm "Following counts.") | Information about items the user is following. | 28.0 |
| groupCount | Integer | Number of groups user is following. | 28.0 |
| hasChatter | Boolean | true if user has access to Chatter; false otherwise. | 31.0 |
| isActive | Boolean | true if user is active; false otherwise. | 28.0 |
| managerId | String | 18-character ID of the user’s manager. | 28.0 |
| managerName | String | Locale-based concatenation of manager's first and last names. | 28.0 |
| phoneNumbers | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.PhoneNumber](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_phone_Num.htm#apex_connectapi_output_phone_Num "Phone number.")\> | Collection of user's phone numbers. | 28.0 |
| thanksReceived | Integer | The number of times the user has been thanked. | 29.0 |
| username | String | Username of the user, such as Admin@mycompany.com. | 28.0 |

#### See Also

- [ConnectApi.UserPage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_page.htm "Page of users.")
- [ConnectApi.UserProfile](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_profile.htm "Details necessary to render a view of a user profile.")