---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 263951912b4c853f5b4ee11abafb0fcb6d1ca1fc9296e3c7471a217d5017fba9
title: AppointmentScheduleAggr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-appointmentscheduleaggr.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-appointmentscheduleaggr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eac5aaffa31af51a7eaa1acd02ac7c006cc8f6fe0759aaf5492bedb00da1a096
products:
  - Salesforce Platform
---

# AppointmentScheduleAggr

Records the utilization of a service resource, by date, for the Load Balancing appointment assignment policy.

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AppointmentDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 52.0
- **Description:** The date of the appointment.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name or ID of the AppointmentScheduleAggr object.

### ResourceUtilizationCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of appointments scheduled for a service resource.

This is a calculated field.

### ServiceResourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 52.0
- **Description:** The service resource associated with the appointment scheduling aggregate.

This is a relationship field.
- **Relationship name:** ServiceResource
- **Relationship type:** relationship
- **Refers to:** [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html)

### TotalResourceUtilization

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 52.0
- **Description:** The number of minutes for which the service resource has scheduled appointments.

This is a calculated field.

### UsageType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 52.0
- **Description:** Specify the usage type of the AppointmentScheduleAggr object.

The default value is 'LightningScheduler'.
- **Possible values:**
  - **FSL_Daily** — FSL_Daily
  - **FSL_Monthly** — FSL_Monthly
  - **FSL_Weekly** — FSL_Weekly
  - **LightningScheduler** — LightningScheduler

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AppointmentScheduleAggrOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [AppointmentScheduleAggrShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

