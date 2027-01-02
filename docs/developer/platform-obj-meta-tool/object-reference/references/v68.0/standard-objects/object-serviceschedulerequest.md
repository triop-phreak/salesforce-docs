---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebd8483d3ecd55468c61dd5cfbff968d5be75377ca6904a74d530d2da74eedcf
title: ServiceScheduleRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-serviceschedulerequest.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceschedulerequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0e1a14249dea5bf68342e35fc00ab7cbaaed9f4639bb807634e706928d81a33
products:
  - Salesforce Platform
---
# ServiceScheduleRequest

## Version

Introduced in API version 65.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### CandidateSvcApptsField

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### ExternalIdentifier

- **Type:** string
- **Properties:** Filter, Group, Sort

### FailureReason

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### FailureReasonDetails

- **Type:** textarea
- **Properties:** Nillable

### IsAllServicesModeEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### IsConsiderSrvcsWithoutTerr

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### IsRestrictedToResource

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** true

### IsRollbackModeEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** true

### KeepSvcApptsScheduledField

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Service Schedule Request.

### NumberOfRqstServiceAppt

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

### NumberOfSchedServiceAppt

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

### ParentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [ServiceScheduleRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceschedulerequest.html)

### RequestSource

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### RequestWinEndDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### RqstWinStartDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### SchedulingPolicyId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** SchedulingPolicy
- **Relationship type:** relationship
- **Refers to:** SchedulingPolicy

### ServiceAppointmentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ServiceAppointment
- **Relationship type:** relationship
- **Refers to:** [ServiceAppointment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html)

### ServiceResourceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ServiceResource
- **Relationship type:** relationship
- **Refers to:** [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html)

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort, Update

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ServiceScheduleRequestHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ServiceScheduleRequestFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ServiceScheduleRequestChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceschedulerequestchangeevent.md): Introduced in API version 68.0.

