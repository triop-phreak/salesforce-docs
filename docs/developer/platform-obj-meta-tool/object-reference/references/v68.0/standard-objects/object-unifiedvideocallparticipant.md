---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ac92577316d45a68ad9fc80da7e181c541f0a92dfbabfcf8ad09f96e2ff7434
title: UnifiedVideoCallParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-unifiedvideocallparticipant.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedvideocallparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 892f2cb2618ea7f3619b9dc344ee0a3e15490775928b29b1dfa64330b6c79dd6
products:
  - Salesforce Platform
---
# UnifiedVideoCallParticipant

Represents a participant in a video call.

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
- **Description:** ID of the video call the person is participating in.

This field is a relationship field.
- **Relationship name:** Activity
- **Relationship type:** relationship
- **Refers to:** [UnifiedVideoCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedvideocall.html)

### ChannelAddress

- **Type:** string
- **Properties:** Filter, Nillable
- **Description:** The email address of the participant. The email address is captured at the time of the communication; it doesn’t change if the contact’s email address is updated later.

### ListenRatio

- **Type:** double
- **Properties:** Filter, Nillable
- **Description:** Ratio of time the participant was listening versus talking in the video call.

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
- **Description:** ID of the person participating in the activity.

This field is a polymorphic relationship field.
- **Relationship name:** Person
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### TalkRatio

- **Type:** double
- **Properties:** Filter, Nillable
- **Description:** Ratio of time the participant was talking versus listening in the video call.

