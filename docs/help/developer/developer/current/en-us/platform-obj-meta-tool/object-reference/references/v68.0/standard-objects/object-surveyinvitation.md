---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c68e384f471acac22fe6fc2b8f0a3bc669b127c4c6dbeea9b34a0fc2df2d3751
title: SurveyInvitation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-surveyinvitation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyinvitation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb634b02b46b73b2713feb0c8bcc6c25ba33d088f9931cfda67430647fef62dc
products:
  - Salesforce Platform
---
# SurveyInvitation

Represents the invitation sent to a participant to complete the survey.

## Version

Introduced in API version 40.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CommunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the Experience Cloud site that you want to send the survey to.
- **Relationship name:** Community
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### ContactId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** ID of the contact who received the invitation. This field is available in API v49.0 and later.
- **Relationship name:** Contact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### EmailBrandingId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the survey email branding object that’s associated with this invitation.
- **Relationship name:** EmailBranding
- **Relationship type:** relationship
- **Refers to:** [SurveyEmailBranding](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyemailbranding.html)

### InvitationLink

- **Type:** url
- **Properties:** Group, Nillable
- **Description:** The URL to the survey that is sent to participants. To query on this field, you need access to the associated Survey record.

### InviteExpiryDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time that the survey invitation expires.

### IsDefault

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 42.0
- **Description:** Determines whether this is the default survey invitation to use when the survey is sent to participants.
- **Default value:** false

### LeadId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** ID of the lead who received the invitation. This field is available in API v49.0 and later.
- **Relationship name:** Lead
- **Relationship type:** relationship
- **Refers to:** [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the survey invitation that appears in the UI.

### OptionsAllowGuestUserResponse

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Determines whether participants who don’t have a Salesforce account can complete the survey.

### OptionsAllowParticipantAccessTheirResponse

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Determines whether participants can access a copy of their responses after they complete the survey.

### OptionsCollectAnonymousResponse

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Determines whether participants can complete the survey anonymously.

### ParticipantId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the participant if the participant is a Salesforce contact, user, or lead.
- **Relationship name:** Participant
- **Relationship type:** polymorphic
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ResponseStatus

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 44.0
- **Description:** The status of a participant’s response to the survey that’s associated with the survey invitation. Possible values include:
- **Possible values:**
  - **NotStarted** — NotStarted — For an invitation with a `ParticipantID`, it means that the recipient hasn’t opened the survey. For an invitation without the `ParticipantID`, it means that none of the recipients have opened the survey.
  - **Started** — Started — For an invitation with a `ParticipantID`, it means that the recipient opened the survey. For an invitation without the `ParticipantID`, it means that the survey has been opened by at least one recipient.
  - **Paused** — Paused — For an invitation with a `ParticipantID`, it means that the recipient has paused the survey. For an invitation without the `ParticipantID`, it means that the survey has been paused by any one of the recipients. Paused isn't available for invitations in which either `OptionsAllowParticipantAccessTheirResponse` or `OptionsCollectAnonymousResponse` is true.
  - **PartiallyCompleted** — PartiallyCompleted — For an invitation with a `ParticipantID` field, it means that the recipient has partially completed the survey. For an invitation without the `ParticipantID` field, it means that at least one recipient has partially completed the survey. Available in API version 63.0 and later.
  - **Completed** — Completed — For an invitation with a `ParticipantID`, it means that the recipient has submitted the survey. For an invitation without the `ParticipantID`, it means that the invitation has been submitted by at least one recipient.

### SurveyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the survey that’s sent in the invitation.
- **Relationship name:** Survey
- **Relationship type:** relationship
- **Refers to:** [Survey](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-survey.html)

### UUID

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** A unique user ID that's added to a survey invitation generated for a contact, lead,or user.

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** ID of the user who received the invitation. This field is available in API v49.0 and later.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SurveyInvitationChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [SurveyInvitationOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [SurveyInvitationShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

