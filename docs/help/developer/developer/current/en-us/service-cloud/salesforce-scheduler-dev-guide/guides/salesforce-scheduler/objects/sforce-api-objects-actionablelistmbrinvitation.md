---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: caf6c322352142f03251576e8d4ef63496f70b5e87eb489aca4309748e6b79a1
title: ActionableListMbrInvitation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/objects/sforce-api-objects-actionablelistmbrinvitation.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/sforce-api-objects-actionablelistmbrinvitation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 488eb0f913fd0e3959ade3251395e19d1e61986129ce140c9a1ffa605e1920a0
products:
  - Scheduler
---

# ActionableListMbrInvitation

Represents a relationship between an Actionable List Member and an Appointment Invitation. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Salesforce Scheduler must be enabled.

## Fields

### ActionableListMemberId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the actionable list member that’s associated with the actionable list member invitation record. This field is a relationship field.
-   **Relationship Name**: ActionableListMember
-   **Relationship Type**: Lookup
-   **Refers To**: ActionableListMember

### AppointmentInvitationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the appointment invitation that’s associated with the actionable list member invitation record. This field is a relationship field.
-   **Relationship Name**: AppointmentInvitation
-   **Relationship Type**: Lookup
-   **Refers To**: AppointmentInvitation

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the current user last viewed a related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the current user last viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Auto-assigned number that identifies the actionable list member invitation record.

### ServiceAppointmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the service appointment that’s associated with the actionable list member invitation. This field is a relationship field.
-   **Relationship Name**: ServiceAppointment
-   **Relationship Type**: Lookup
-   **Refers To**: ServiceAppointment

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

[ActionableListMbrInvitationFeed](https://developer.salesforce.com/docs/atlas.en-us.244.0.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.

[ActionableListMbrInvitationHistory](https://developer.salesforce.com/docs/atlas.en-us.244.0.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

