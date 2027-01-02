---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6fb571e156207e26b69e3dc228cda595706fc4b2b23a21ba71a97006c99b8edb
title: EventStagedInviteeEmail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-eventstagedinviteeemail.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventstagedinviteeemail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8f4ba6ad341801f3a4f042e3a0591f83ebcc01b3de095105aaa213352c50be7
products:
  - Salesforce Platform
---
# EventStagedInviteeEmail

Represents the relationship between an event and an email address invited to the event that doesn’t match to a user, contact, or lead record. Data about the unmatched email address is represented in StagedInviteeEmail. This object represents event-related details, such as the invitee's attendance response to the event.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 66.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`

## Special Access Rules
- This object is available with Einstein Activity Capture when Sync Email as Salesforce Activity is turned on.

## Fields

### EventId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The unique ID of the related event record.

This field is a relationship field.
- **Relationship name:** Event
- **Relationship type:** relationship
- **Refers to:** [Event](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.html)

### IsArchived

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the event is archived (`true`) or not (`false`). This value helps manage high volumes of archived events, improving query performance.
- **Default value:** false

### IsOrganizer

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the invitee is the event organizer (`true`) or not (`false`).
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The invited email address.

### StagedInviteeEmailId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The unique ID of the related invitee email address record.

This field is a relationship field.
- **Relationship name:** StagedInviteeEmail
- **Relationship type:** masterdetail
- **Refers to:** [StagedInviteeEmail](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-stagedinviteeemail.html)

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The attendance response to the event from the invitee.
- **Possible values:**
  - **Accepted**
  - **Declined**
  - **Maybe**
  - **New**
  - **Uninvited**

