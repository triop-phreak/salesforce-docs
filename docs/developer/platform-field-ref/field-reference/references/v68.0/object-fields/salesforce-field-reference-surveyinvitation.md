---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f183ec83ad39352ade080181d1e60d4142652ad000adf70e9ed2727d4af5f98a
title: SurveyInvitation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-surveyinvitation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-surveyinvitation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab0f5384560f224d377d41f39437424749366aa848a7689a04ebdadca2af8b02
products:
  - Salesforce Platform
---

# SurveyInvitation

Represents the invitation sent to a participant to complete the survey.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SurveyInvitation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyinvitation.htm) in the *Object Reference for the Salesforce Platform* and *Salesforce Feedback Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CommunityId`|Network ID|reference| |18| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EmailBrandingId`|Survey Email Branding ID|reference| |18| | |
|`Id`|Survey Invitation ID|id| |18| | |
|`InvitationLink`|Invitation Link|url| |255| | |
|`InviteExpiryDateTime`|Invitation Expires On|datetime| | | | |
|`IsDefault`|Is Default|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LeadId`|Lead ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OptionsAllowGuestUserResponse`|Let Guests Respond|boolean| | | | |
|`OptionsAllowParticipantAccessTheirResponse`|Can See Their Response|boolean| | | | |
|`OptionsCollectAnonymousResponse`|Can Respond Anonymously|boolean| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParticipantId`|Participant ID|reference| |18| | |
|`ResponseStatus`|Response Status|picklist| |255| | |
|`SurveyId`|Survey ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UUID`|UUID|string| |36| | |
|`UserId`|User ID|reference| |18| | |

## SurveyInvitationShare

Sharing for SurveyInvitation.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

