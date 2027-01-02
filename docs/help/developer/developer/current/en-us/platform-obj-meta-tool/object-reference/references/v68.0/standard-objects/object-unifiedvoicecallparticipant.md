---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e709379c7b1b23de68f36f33e1543f3010a92b1c39fc1f20081a7e7f545f2ecb
title: UnifiedVoiceCallParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-unifiedvoicecallparticipant.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedvoicecallparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 702fba3a8b0404033ab06ca4007ed6cd887ce036fdf1d254031c1d8a5063600d
products:
  - Salesforce Platform
---
# UnifiedVoiceCallParticipant

Represents a participant in a voice call.

## Version

Available for reports and dashboards in API version 59.0 and later.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

**note:** This object is available only for reporting. It isn’t supported for SOQL queries and APIs.

## Special Access Rules
- We’re retiring Einstein Activity Capture Activity 360 Reporting. Starting in Summer ’25, this object isn’t available with Einstein Activity Capture unless Activity 360 Reporting was enabled in your org in Spring ’25 or earlier. See Knowledge Article: [Einstein Activity Capture Activity 360 Reporting, Activity Metrics, Activities Dashboard Upcoming Retirement](https://help.salesforce.com/s/articleView?id=004633781&type=1)

## Fields

### ActivityId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the voice call the person is participating in.

This field is a relationship field.
- **Relationship name:** Activity
- **Relationship type:** relationship
- **Refers to:** [UnifiedVoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedvoicecall.html)

### ChannelAddress

- **Type:** string
- **Properties:** Filter, Nillable
- **Description:** The phone number of the participant. The phone number is captured at the time of the communication; it doesn’t change if the contact’s phone number is updated later.

### ListenRatio

- **Type:** double
- **Properties:** Filter, Nillable
- **Description:** Ratio of time the participant was listening versus talking in the voice call.

### ParticipantType

- **Type:** picklist
- **Properties:** Filter, Nillable, Restricted picklist
- **Description:** The participant’s role in the activity.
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
- **Description:** ID of the person participating in the voice call.

This field is a polymorphic relationship field.
- **Relationship name:** Person
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### TalkRatio

- **Type:** double
- **Properties:** Filter, Nillable
- **Description:** Ratio of time the participant was talking versus listening in the voice call.

