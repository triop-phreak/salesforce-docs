---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd539e6164222ca773a81c593be2fda1653d8b3f91186faca4f74728538ec6db
title: InteractionAttendee
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-interactionattendee.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-interactionattendee.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c5db540e23a6ef0eda8f47251b3dd2cbbecc9a1914349ab878bb79f05bdcf0a
products:
  - Financial Services
---

# InteractionAttendee

Represents an attendee of an interaction. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AttendeeResponse

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the response of the attendee to the interaction.
- **Possible values**:

  - `Accepted`
  - `Declined`
  - `Awaiting Response`

### AttendeeType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The type of attendee.
- **Possible values**:

  - `External`
  - `Internal`

### ContactId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The contact who attended the interaction.

### EmailAddress

- **Type**: email
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The email address of the attendee.

### EventId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The event on Salesforce calendar for this attendee.

### InteractionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The interaction for which this attendee record is created.

### IsOrganizer

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the attendee is the interaction organizer.
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastSyncedDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when a sync was performed to create or update an interaction from an email client or other solutions in Salesforce.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the interaction attendee.

### UserId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The user who attended the interaction.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InteractionAttendeeChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [InteractionAttendeeFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [InteractionAttendeeHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
