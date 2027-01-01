---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 6858578e71293a7b2a3c591860e88f6b9c47b5d7d5b4292ca01d479478f33780
title: ConnectApi.UserCapabilities
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_user_capabilities.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_capabilities.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 082ba20ac277a137f5b3036e3c6bbb3e6b794cadd3a85c9dc6305e8e6ce5ded5
description: Capabilities associated with a user profile.
---
# ConnectApi.UserCapabilities

Capabilities associated with a user profile.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| canChat | Boolean | Specifies if the context user can use Chatter Messenger with the subject user (true) or not (false) | 29.0 |
| canDirectMessage | Boolean | Specifies if the context user can direct message the subject user (true) or not (false) | 29.0 |
| canEdit | Boolean | Specifies if the context user can edit the subject user’s account (true) or not (false) | 29.0 |
| canFollow | Boolean | Specifies if the context user can follow the subject user’s feed (true) or not (false) | 29.0 |
| canViewFeed | Boolean | Specifies if the context user can view the feed of the subject user (true) or not (false) | 29.0 |
| canViewFullProfile | Boolean | Specifies if the context user can view the full profile of the subject user (true) or only the limited profile (false) | 29.0 |
| isModerator | Boolean | Specifies if the subject user is a Chatter moderator or admin (true) or not (false) | 29.0 |

#### See Also

- [ConnectApi.UserProfile](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_profile.htm "Details necessary to render a view of a user profile.")