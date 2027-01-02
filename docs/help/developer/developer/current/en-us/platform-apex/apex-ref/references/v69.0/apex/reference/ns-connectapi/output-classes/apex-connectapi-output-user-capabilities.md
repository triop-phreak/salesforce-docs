---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe4679dee76fd025e88d1dfa1d912ea6a4dd1a352df10acb15774ab93eb24f8f
title: ConnectApi.UserCapabilities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-user-capabilities.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-capabilities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 717ccfccc4a417fac0f55a45a6f9dddaee2d578204b58074d8077dcb8cfab7c8
products:
  - Salesforce Platform
---

# ConnectApi.UserCapabilities

Capabilities associated with a user profile.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`canChat`|Boolean|Specifies if the context user can use Chatter Messenger with the subject user (`true`) or not (`false`)|29.0|
|`canDirectMessage`|Boolean|Specifies if the context user can direct message the subject user (`true`) or not (`false`)|29.0|
|`canEdit`|Boolean|Specifies if the context user can edit the subject user’s account (`true`) or not (`false`)|29.0|
|`canFollow`|Boolean|Specifies if the context user can follow the subject user’s feed (`true`) or not (`false`)|29.0|
|`canViewFeed`|Boolean|Specifies if the context user can view the feed of the subject user (`true`) or not (`false`)|29.0|
|`canViewFullProfile`|Boolean|Specifies if the context user can view the full profile of the subject user (`true`) or only the limited profile (`false`)|29.0|
|`isModerator`|Boolean|Specifies if the subject user is a Chatter moderator or admin (`true`) or not (`false`)|29.0|

**See Also**  


-   [ConnectApi.UserProfile](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-user-profile.md)

