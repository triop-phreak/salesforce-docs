---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71b42caf72c2ad1533a04b4e4ba04d1ca51df26d08e5d4102cea8d52a41be417
title: NetworkMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-networkmember.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-networkmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ba69e28287bd165ee4027582ed0aa43e359e73cf7c431b735c708771d5cf2e4
products:
  - Salesforce Platform
---

# NetworkMember

Represents a member of an Experience Cloud site. Members can be either users in your company or external users with portal profiles. This object is available in API version 26.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [NetworkMember](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_networkmember.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DefaultGroupNotificationFrequency`|Default Notification Frequency when Joining Groups|picklist| |40| | |
|`DigestFrequency`|Chatter Email Highlights Frequency|picklist| |40| | |
|`Id`|Site Member ID|id| |18| | |
|`LastChatterActivityDate`|Last Chatter Activity Date|date| | | | |
|`MemberId`|User ID|reference| |18| | |
|`NetworkId`|Network ID|reference| |18| | |
|`PreferencesDisCommentAfterLikeEmail`|DisCommentAfterLikeEmail|boolean| | | | |
|`PreferencesDisMentionsCommentEmail`|DisMentionsCommentEmail|boolean| | | | |
|`PreferencesDisProfPostCommentEmail`|DisProfPostCommentEmail|boolean| | | | |
|`PreferencesDisableAllFeedsEmail`|DisableAllFeedsEmail|boolean| | | | |
|`PreferencesDisableBestAnswerEmail`|DisableBestAnswerEmail|boolean| | | | |
|`PreferencesDisableBookmarkEmail`|DisableBookmarkEmail|boolean| | | | |
|`PreferencesDisableChangeCommentEmail`|DisableChangeCommentEmail|boolean| | | | |
|`PreferencesDisableDirectMessageEmail`|DisableDirectMessageEmail|boolean| | | | |
|`PreferencesDisableEndorsementEmail`|DisableEndorsementEmail|boolean| | | | |
|`PreferencesDisableFollowersEmail`|DisableFollowersEmail|boolean| | | | |
|`PreferencesDisableItemFlaggedEmail`|DisableItemFlaggedEmail|boolean| | | | |
|`PreferencesDisableLaterCommentEmail`|DisableLaterCommentEmail|boolean| | | | |
|`PreferencesDisableLikeEmail`|DisableLikeEmail|boolean| | | | |
|`PreferencesDisableMentionsPostEmail`|DisableMentionsPostEmail|boolean| | | | |
|`PreferencesDisableMessageEmail`|DisableMessageEmail|boolean| | | | |
|`PreferencesDisablePendingReviewEmail`|DisablePendingReviewEmail|boolean| | | | |
|`PreferencesDisableProfilePostEmail`|DisableProfilePostEmail|boolean| | | | |
|`PreferencesDisableSharePostEmail`|DisableSharePostEmail|boolean| | | | |
|`ReputationPoints`|Reputation Points|double| | |15|0|
|`SystemModstamp`|System Modstamp|datetime| | | | |

