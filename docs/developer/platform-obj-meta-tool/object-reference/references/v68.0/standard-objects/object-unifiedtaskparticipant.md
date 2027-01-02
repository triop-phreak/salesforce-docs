---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9d594e9a8a0dd8756267a92f1202e4f6e23e4e22f64c811f57e117f1d3ac221
title: UnifiedTaskParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-unifiedtaskparticipant.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedtaskparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e76704661942527be4465164b5e665b37c9b2340e0da92f0b99aef6b31a52dc
products:
  - Salesforce Platform
---
# UnifiedTaskParticipant

Represents a participant in a task.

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
- **Description:** ID of the activity the person is participating in.

This field is a relationship field.
- **Relationship name:** Activity
- **Relationship type:** relationship
- **Refers to:** [UnifiedTask](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedtask.html)

### ChannelAddress

- **Type:** string
- **Properties:** Filter, Nillable
- **Description:** Username of the participant. The username is captured at the time of the communication; it doesn’t change if the contact’s username is updated later.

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
- **Description:** ID of the contact, lead, or user participating in the activity.

This field is a polymorphic relationship field.
- **Relationship name:** Person
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

