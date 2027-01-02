---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19e79449c1dde80616ea42cd2154382e9b54fd4d75a30992012640795c7a40da
title: UnifiedMeetingParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-unifiedmeetingparticipant.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedmeetingparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed7d89005bcb5ea581e244567724efe773494c781072ac3231e517c4c8b4461d
products:
  - Salesforce Platform
---
# UnifiedMeetingParticipant

Represents a participant in a meeting.

**important:** Starting in Summer ’25, this object isn’t available unless Activity 360 Reporting was enabled in your org in Spring ’25 or earlier. See Knowledge Article: [Einstein Activity Capture Activity 360 Reporting, Activity Metrics, Activities Dashboard Upcoming Retirement](https://help.salesforce.com/s/articleView?id=004633781&type=1)

## Version

Available for reports and dashboards in API version 59.0 and later.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

**note:** This object is available only for reporting. It isn’t supported for SOQL queries and APIs.

## Special Access Rules
- Einstein Activity Capture and Activity 360 Reporting must be enabled.

## Fields

### ActivityId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the meeting that the person is participating in.

This field is a relationship field.
- **Relationship name:** Activity
- **Relationship type:** relationship
- **Refers to:** [UnifiedMeeting](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedmeeting.html)

### ChannelAddress

- **Type:** string
- **Properties:** Filter, Nillable
- **Description:** The email address of the participant. The email address is captured at the time of the communication; it doesn’t change if the contact’s email address is updated later.

### ParticipantType

- **Type:** picklist
- **Properties:** Filter, Nillable, Restricted picklist
- **Description:** The participant’s role in the meeting.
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
- **Description:** ID of the contact, lead, or user participating in the meeting.

This field is a polymorphic relationship field.
- **Relationship name:** Person
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

