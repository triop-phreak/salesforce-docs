---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f1699f07828a923120e09a2afe96dd0b37bd420b8e9b33c2e3cc09918d934a0
title: EnablementCoachingAttendee
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-enablementcoachingattendee.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-enablementcoachingattendee.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f00b6ca8cf0029b92ae8f9649e1336b2becf673d7e58fb0f06c0c584589b25ff
products:
  - Life Sciences
---

# EnablementCoachingAttendee

Represents the attendees of an enablement coaching. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcknowledgedDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the enablement coaching was acknowledged by the attendee.

### AttendeeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The person attending the enablement coaching.

    This field is a relationship field.

-   **Relationship Name**: Attendee
-   **Refers To**: User

### AttendeeRole

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the attendee's role in the enablement coaching.

### Comments

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Notes or remarks provided by the attendee regarding the enablement coaching.

### EnablementCoachingId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The enablement coaching associated with the attendee.

    This field is a relationship field.

-   **Relationship Name**: EnablementCoaching
-   **Relationship Type**: Master-detail
-   **Refers To**: EnablementCoaching (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it's possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The unique identifier of the enablement coaching record.

