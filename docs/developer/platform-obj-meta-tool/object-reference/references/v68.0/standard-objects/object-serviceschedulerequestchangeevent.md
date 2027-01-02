---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d66b158d6f5c421f6deee73d9c0a9758e8f09016c989468fa964704ba4656435
title: ServiceScheduleRequestChangeEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-serviceschedulerequestchangeevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceschedulerequestchangeevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fe727e7edcdcce395799a6a897474815c7f82ae4513eb51544da07e19489ba8
products:
  - Salesforce Platform
---
# ServiceScheduleRequestChangeEvent

## Version

Introduced in API version 68.0.

## Supported Calls

`describeSObjects()`, `retrieve()`

## Fields

### CandidateSvcApptsField

- **Type:** string
- **Properties:** Nillable

### ChangeEventHeader

- **Type:** complexvalue

### ExternalIdentifier

- **Type:** string
- **Properties:** Nillable

### FailureReason

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist

### FailureReasonDetails

- **Type:** textarea
- **Properties:** Nillable

### IsAllServicesModeEnabled

- **Type:** boolean
- **Properties:** Defaulted on create
- **Default value:** false

### IsConsiderSrvcsWithoutTerr

- **Type:** boolean
- **Properties:** Defaulted on create
- **Default value:** false

### IsRestrictedToResource

- **Type:** boolean
- **Properties:** Defaulted on create
- **Default value:** false

### IsRollbackModeEnabled

- **Type:** boolean
- **Properties:** Defaulted on create
- **Default value:** false

### KeepSvcApptsScheduledField

- **Type:** string
- **Properties:** Nillable

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create
- **Description:** The name of the ServiceScheduleRequestChangeEvent.

### NumberOfRqstServiceAppt

- **Type:** int
- **Properties:** Nillable

### NumberOfSchedServiceAppt

- **Type:** int
- **Properties:** Nillable

### ParentId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** ParentId
- **Relationship type:** relationship
- **Refers to:** [ServiceScheduleRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceschedulerequest.html)

### ReplayId

- **Type:** string
- **Properties:** Nillable

### RequestSource

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist

### RequestWinEndDateTime

- **Type:** datetime
- **Properties:** Nillable

### RqstWinStartDateTime

- **Type:** datetime
- **Properties:** Nillable

### SchedulingPolicyId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** SchedulingPolicyId
- **Relationship type:** relationship
- **Refers to:** SchedulingPolicy

### ServiceAppointmentId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** ServiceAppointmentId
- **Relationship type:** relationship
- **Refers to:** [ServiceAppointment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html)

### ServiceResourceId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** ServiceResourceId
- **Relationship type:** relationship
- **Refers to:** [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html)

### Status

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist

### Type

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist

