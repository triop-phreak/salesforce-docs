---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc712f88188925bae5334301a230ddd0ed78ee986a2769863562bf2b6c31d3df
title: CarePgmEnrleeStatusPeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-carepgmenrleestatusperiod.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-carepgmenrleestatusperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53de3b78bd1d804ff43c388a2c5853ab0e0e1abb3994d3c6a8ac10634ec2449b
products:
  - Life Sciences
---

# CarePgmEnrleeStatusPeriod

Represents the historical changes to the status or stage of a care program enrollee. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CareProgramEnrolleeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The parent Care program Enrollee that's associated with the status period.

  This field is a relationship field.

- **Relationship Name**: CareProgramEnrollee
- **Relationship Type**: Master-detail
- **Refers To**: CareProgramEnrollee (the master object)

### EffectiveEndDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The effective end date and time of the role.

### EffectiveStartDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The effective start date and time of the role.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the care program enrollee status period.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Specifies the status of the enrollee.

### StatusReason

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The reason for the status.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CarePgmEnrleeStatusPeriodChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [CarePgmEnrleeStatusPeriodFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [CarePgmEnrleeStatusPeriodHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
