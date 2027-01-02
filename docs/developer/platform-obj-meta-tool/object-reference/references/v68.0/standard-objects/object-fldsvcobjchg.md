---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea63582ba645d9408e873d821d1f4d33e8deee3b7df4f21c43792d8a120ea045
title: FldSvcObjChg
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-fldsvcobjchg.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fldsvcobjchg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b4812233a9a485a390bfb3cdbbc9e8d42c0c14f75c21132e00b9f8a1637d5f6
products:
  - Salesforce Platform
---
# FldSvcObjChg

Represents a change made to one of a service appointment’s tracked fields.

## Version

Introduced in API version 63.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- - Field Service must be enabled.
- The Field Service managed package must be installed.
- The **Track the lifecycle of service appointments** setting in **Setup** **Field Service Settings** must be enabled.
- The Platform Integration User must have the Manage Service Appointment Lifecycle and the View Service Appointment Lifecycle permissions.
- To view this object, users must have the View Service Appointment Lifecycle user permission.

## Fields

### Activity

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The available scheduling activities for the service appointment.
- **Possible values:**
  - **AddedToBundle** — AddedToBundle — Currently not supported
  - **BundleMemberAdded** — BundleMemberAdded — Currently not supported
  - **BundleMemberRemoved** — BundleMemberRemoved — Currently not supported
  - **Created** — Created
  - **Deleted** — Deleted
  - **RemovedFromBundle** — RemovedFromBundle — Currently not supported
  - **Rescheduled** — Rescheduled — An appointment is considered ‌rescheduled if a change is made to its assigned service resource or to its scheduled start time.
  - **Scheduled** — Scheduled
  - **ServiceResourceAssigned** — ServiceResourceAssigned
  - **StatusChanged** — StatusChanged — The service appointment status was changed. The manual activities of scheduling, rescheduling, and unscheduling are also reported as status changes because they change the status of an appointment.
  - **Unscheduled** — Unscheduled
  - **Updated** — Updated — Captures changes made to one or more of the tracked scheduling fields that aren’t associated with another activity.

### ActivityDetails

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Details about the scheduling activity such as the scheduling policy that was used and the unscheduling reason (when applicable).

### ActivityTimeStamp

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Date and time of when the change to the service appointment was made.

### IsPrimary

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the change was made directly to the service appointment or indirectly. If the change was made directly to the appointment, it’s flagged as Primary. If it was made to another appointment and affected this one, it’s flagged as Secondary.
- **Default value:** false

### OriginalSvcAppointment

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The ID of the service appointment that was changed. The field value isn’t deleted when the Service Appointment object is deleted.

### ServiceAppointmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the service appointment that was changed. Because this is a relationship field, the field value is deleted when the Service Appointment object is deleted.

This field is a relationship field.
- **Relationship name:** ServiceAppointment
- **Relationship type:** relationship
- **Refers to:** [ServiceAppointment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html)

### TimeZone

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The time zone of the service appointment or the assigned resource.

### Transaction

- **Type:** string
- **Properties:** Create, Filter, idLookup, Nillable, Sort, Update
- **Description:** The last transaction ID of the scheduling and optimization request that updated this object. The transaction ID is automatically generated and populated by the Enhanced Scheduling and Optimization engine.

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The user who made the change to the service appointment. If an activity is a scheduled job, it’s registered with the System Administrator user who configured it.

This field is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

