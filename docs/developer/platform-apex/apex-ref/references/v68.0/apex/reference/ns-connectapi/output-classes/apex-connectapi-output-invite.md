---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eac9135cbe3851d9d3c31984e2a7ffa95a8a58d82c6760daa35489e2a80c3609
title: ConnectApi.Invitation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-invite.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-invite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8648078c67332605f7f21e2fd937748a513af6cc28613527f1f31cb3f8fabae2
products:
  - Salesforce Platform
---

# ConnectApi.Invitation

An invitation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`email`|String|Email address of the user.|39.0|
|`status`|[`ConnectApi.​GroupViral​InvitationsStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapigroupviralinvitationsstatus)|Specifies the status of an invitation to join a group. Values are:<ul><li>`ActedUponUser`—The user was added to the group. An email was sent asking the user to visit the group.</li><li>`Invited`—An email was sent asking the user to sign up for the org.</li><li>`MaxedOutUsers`—The group has the maximum allowed members.</li><li>`MultipleError`—The user wasn’t invited due to multiple errors.</li><li>`NoActionNeededUser`—The user is already a member of the group.</li><li>`NotVisibleToExternalInviter`—The user is not accessible to the user sending the invitation.</li><li>`Unhandled`—The user couldn’t be added to the group for an unknown reason.</li></ul>|39.0|
|`userId`|String|ID of the user.|39.0|

**See Also**  


-   [ConnectApi.Invitations](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-invite-collection.md)

