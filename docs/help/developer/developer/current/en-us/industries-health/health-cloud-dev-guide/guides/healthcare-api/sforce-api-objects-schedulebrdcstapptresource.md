---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77538c8d9c019da2b4cb854d16bf4fc276a5c32d2fab2d67447de1cf521b7a49
title: ScheduleBrdcstApptResource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-schedulebrdcstapptresource.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-schedulebrdcstapptresource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02f4fb1eca9f62392b77b047a3042e41bce8583ba2194df324c58736123c30e7
products:
  - Health
---

# ScheduleBrdcstApptResource

Represents a junction between a Schedule Broadcast Appointment and a Service Resource. This object represents the resources to whom a schedule broadcast is sent. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AppointmentStatus

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The status of the appointment that's broadcasted to the resource.
-   **Default value**: `Unassigned`
-   **Possible values**:

    -   `Accepted`
    -   `Assigned`
    -   `Expired`
    -   `Rejected`
    -   `Unassigned`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ResourceReferenceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The resource to whom the schedule broadcast appointment is sent.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ResourceReference
-   **Relationship Type**: Lookup
-   **Refers To**: ServiceResource

### ScheduleBroadcastAppointmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The schedule broadcast appointment associated with the schedule broadcast appointment resource.

    This field is a relationship field.

-   **Relationship Name**: ScheduleBroadcastAppointment
-   **Relationship Type**: Lookup
-   **Refers To**: ScheduleBroadcastAppointment

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ScheduleBrdcstApptResourceChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [ScheduleBrdcstApptResourceFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [ScheduleBrdcstApptResourceHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [ScheduleBrdcstApptResourceShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

