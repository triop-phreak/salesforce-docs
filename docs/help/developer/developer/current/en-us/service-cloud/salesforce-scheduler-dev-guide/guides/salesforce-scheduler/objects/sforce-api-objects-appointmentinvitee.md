---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81640e84668566dc7e87d0a809f5d25b626f4355d1314864aa29182fc0b19a29
title: AppointmentInvitee
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/objects/sforce-api-objects-appointmentinvitee.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/sforce-api-objects-appointmentinvitee.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 330b07e883b77b51878cc684d20d022cc342ee3813462ace902f0f228061dd64
products:
  - Scheduler
---

# AppointmentInvitee

Represents information about the participant and resources required for creating an appointment invitation URL. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Salesforce Scheduler must be enabled.

## Fields

### AppointmentInvitationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the appointment invitation. This field is a relationship field.
-   **Relationship Name**: AppointmentInvitation
-   **Relationship Type**: Lookup
-   **Refers To**: AppointmentInvitation

### IsPrimaryResource

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether a service resource that's used to book an appointment is a primary resource.
-   **Default value**: `false`

### IsRequiredResource

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether a service resource is required to book an appointment.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Date on which the appointment invitee record was last modified. Its label in the user interface is Last Modified Date.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Date on which the appointment invitee record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Auto-assigned number that identifies the appointment invitee.

### ParticipantServiceResourceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Service resource who's assigned to the appointment invitation. This field is a relationship field.
-   **Relationship Name**: ParticipantServiceResource
-   **Relationship Type**: Lookup
-   **Refers To**: ServiceResource

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

[AppointmentInviteeChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_change_event.htm): Change events are available for the object.

[AppointmentInviteeFeed](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.

[AppointmentInviteeHistory](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

[AppointmentInviteeOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_ownersharingrule.htm): Sharing rules are available for the object.

[AppointmentInviteeShare](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_share.htm): Sharing is available for the object.

