---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0c7197ee0c7d9ca4c7143125c5a5fa9fab1c9408431fbacc51e1702dff12202
title: UnifiedEmailParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-unifiedemailparticipant.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedemailparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 985b6c0b80e8e82b2f010e37abd9bee302b05b7c91cb9133c68ee9642dec0841
products:
  - Salesforce Platform
---
# UnifiedEmailParticipant

Represents a participant in an email.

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
- **Description:** ID of the email the person is participating in.

This field is a relationship field.
- **Relationship name:** Activity
- **Relationship type:** relationship
- **Refers to:** [UnifiedEmail](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedemail.html)

### ChannelAddress

- **Type:** string
- **Properties:** Filter, Nillable
- **Description:** Email address of the participant. The email address is captured at the time of the communication; it doesn’t change if the contact’s email address is updated later.

### ParticipantType

- **Type:** picklist
- **Properties:** Filter, Nillable, Restricted picklist
- **Description:** Participant’s role in the email.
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
- **Description:** ID of the person participating in the email.

This field is a polymorphic relationship field.
- **Relationship name:** Person
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

