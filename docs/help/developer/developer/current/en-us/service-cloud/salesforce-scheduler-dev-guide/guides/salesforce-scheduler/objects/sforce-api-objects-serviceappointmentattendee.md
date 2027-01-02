---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60c70fba4be7d196de62e6661732bac186e6d5e6c9b9c56240d87f2e6ee0835f
title: ServiceAppointmentAttendee
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/objects/sforce-api-objects-serviceappointmentattendee.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/sforce-api-objects-serviceappointmentattendee.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33c96b2aa4178a81fc9893dda78fccd0af2d5e9ea4d823ef1ade1ebf99e8a36c
products:
  - Scheduler
---

# ServiceAppointmentAttendee

Represents a Lead, Contact, or Person Account who is associated with the Service Appointment of type Group. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Salesforce Scheduler must be enabled.

## Fields

### AttendeeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The customer who is attending the associated service appointment. This field is a polymorphic relationship field.
-   **Relationship Name**: Attendee
-   **Relationship Type**: Lookup
-   **Refers To**: Person Account, Contact, Lead

### AttendeeIdentifier

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The alphanumeric unique identifier of the appointment attendee. For example, D101, E63, A5015.

### AttendeeType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the role of an appointment attendee.
-   **Default value**: `Patient`
-   **Possible values**:

    -   `Guest`
    -   `Patient`

### Email

-   **Type**: email
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The email of the attendee.

### HasAttended

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the attendee has attended the associated service appointment (`true`) or not (`false`). Available in API version 61.0 and later.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the service appointment attendee record was last modified. Its label in the user interface is Last Modified Date.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the service appointment attendee record was last viewed.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the service appointment attendee record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ServiceAppointmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The service appointment associated with the appointment attendee. This field is a relationship field.
-   **Relationship Name**: ServiceAppointment
-   **Relationship Type**: Lookup
-   **Refers To**: ServiceAppointment

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The status of the service appointment attendee. These values are available in API version 61.0 and later.
-   **Default value**: `Enrolled`
-   **Possible values**:

    -   `Enrolled`
    -   `Unenrolled`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

[ServiceAppointmentAttendeeFeed](https://developer.salesforce.com/docs/atlas.en-us.246.0.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.

[ServiceAppointmentAttendeeHistory](https://developer.salesforce.com/docs/atlas.en-us.246.0.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

[ServiceAppointmentAttendeeOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.246.0.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm): Sharing rules are available for the object.

[ServiceAppointmentAttendeeShare](https://developer.salesforce.com/docs/atlas.en-us.246.0.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm): Sharing is available for the object.

