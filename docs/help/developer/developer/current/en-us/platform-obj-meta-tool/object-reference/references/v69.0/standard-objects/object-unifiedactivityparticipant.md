---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87c48e22caedfe8fa65783c7b298422450f65212349a556635d7e2fa55c1e848
title: UnifiedActivityParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-unifiedactivityparticipant.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedactivityparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6ff67fe1e392dd416869e70d0045ab210d97565e49ad5b80d61cc087536c4ee
products:
  - Salesforce Platform
---
# UnifiedActivityParticipant

Represents a participant in an activity. For example, a participant in a voice call is someone who initiated the call or someone who received the call.

## Version

Available for reports and dashboards in API version 59.0 and later.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

**note:** This object is available only for reporting. It isn’t supported for SOQL queries and APIs.

## Special Access Rules

We’re retiring Einstein Activity Capture Activity 360 Reporting. Starting in Summer ’25, this object isn’t available with Einstein Activity Capture unless Activity 360 Reporting was enabled in your org in Spring ’25 or earlier. See Knowledge Article: [Einstein Activity Capture Activity 360 Reporting, Activity Metrics, Activities Dashboard Upcoming Retirement](https://help.salesforce.com/s/articleView?id=004633781&type=1)

## Fields

### ActivityId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the activity that the person participated in.

This field is a polymorphic relationship field.
- **Relationship name:** Activity
- **Relationship type:** relationship
- **Refers to:** [UnifiedActivity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedactivity.html), [UnifiedEmail](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedemail.html), [UnifiedMeeting](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedmeeting.html), [UnifiedTask](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedtask.html), [UnifiedVideoCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedvideocall.html), [UnifiedVoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedvoicecall.html)

### ChannelAddress

- **Type:** string
- **Properties:** Filter, Nillable
- **Description:** The channel-specific address used to identify the participant in an external communication. For example, an email address in an email or a phone number in a voice call. The value is captured at the time of the communication; it doesn’t change if the contact’s email address or phone number is updated later.

### ParticipantType

- **Type:** picklist
- **Properties:** Filter, Nillable, Restricted picklist
- **Description:** The role of the participant in the activity.
- **Possible values:**
  - **AssignedTo**
  - **Attendee**
  - **BCC**
  - **CC**
  - **From**
  - **OptionalAttendee**
  - **Organizer**
  - **To**

### PersonId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the person who participated in the activity.

This field is a polymorphic relationship field.
- **Relationship name:** Person
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

