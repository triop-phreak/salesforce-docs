---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f6021c6111ce9dc7039dfdeb3e5b4b022310a9d3b6ef7da2b8c12666c41ca91
title: AppointmentScheduleLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-appointmentschedulelog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-appointmentschedulelog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05def2903a45476d3afc26e7f157fb8c9e1a9e4bd4270c5505398d5f868fba7b
products:
  - Salesforce Platform
---

# AppointmentScheduleLog

Stores service appointments of each service Resource.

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

### AppointmentScheduleAggrId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 52.0
- **Description:** The appointment scheduling aggregate associated with the appointment scheduling log.

This is a relationship field.
- **Relationship name:** AppointmentScheduleAggr
- **Relationship type:** masterdetail
- **Refers to:** [AppointmentScheduleAggr](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-appointmentscheduleaggr.html)

### IsUsedForResourceUtilization

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 52.0
- **Description:** Indicates whether the appointment scheduling log is used for deriving the appointment scheduling aggregate.

The default value is 'false'.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name or ID of the AppointmentScheduleLog object.

### RelatedRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 52.0
- **Description:** The service appointment, resource absence, event, or any other related record associated with the appointment scheduling log.

This is a polymorphic relationship field.
- **Relationship name:** RelatedRecord
- **Relationship type:** polymorphic
- **Refers to:** [Event](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.html), [ResourceAbsence](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-resourceabsence.html), [ServiceAppointment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html)

### ResourceUtilization

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 52.0
- **Description:** The number of minutes the service resource already has scheduled appointments for.

### SchedulingScope

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 66.0

### ServiceResourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 52.0
- **Description:** The service resource associated with the appointment scheduling log.

This is a relationship field.
- **Relationship name:** ServiceResource
- **Relationship type:** relationship
- **Refers to:** [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html)

### UsageType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 52.0
- **Description:** Specify the product associated with the AppointmentScheduleLog object.

The default value is 'LightningScheduler'.
- **Possible values:**
  - **FSL_Daily** — FSL_Daily — FSL - Daily
  - **FSL_Monthly** — FSL_Monthly — FSL - Monthly
  - **FSL_Weekly** — FSL_Weekly — FSL - Weekly
  - **LightningScheduler** — LightningScheduler — Lightning Scheduler

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AppointmentScheduleLogChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [AppointmentScheduleLogFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [AppointmentScheduleLogHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [AppointmentScheduleLogOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [AppointmentScheduleLogShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

