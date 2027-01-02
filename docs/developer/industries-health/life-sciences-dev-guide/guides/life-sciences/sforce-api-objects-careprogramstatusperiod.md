---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6458ea71c4a9439d43ce94ea7ca9322fa6819ae8c94903951f565221f9904d2
title: CareProgramStatusPeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-careprogramstatusperiod.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-careprogramstatusperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 123a2e363507671d031c0cb0eeb1544deeda02422abae6b55bda861f219c4b21
products:
  - Life Sciences
---

# CareProgramStatusPeriod

Represents the historical changes to the status of a care program. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AreDatesTentative

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the period dates are actual or expected.
- **Default value**: `false`

### CareProgram

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The parent care program associated with the status.

  This field is a relationship field.

- **Relationship Name**: CareProgram
- **Relationship Type**: Master-detail
- **Refers To**: CareProgram (the master object)

### EffectiveEndDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The end date and time of the period when the specified status was in effect for the specified care program.

### EffectiveStartDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The start date and time of the period when the specified status was in effect for the specified care program.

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
- **Description**: The name of the care program status period.

### Reason

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The reason why the care program was assigned the status.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Specifies the status of the care program.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [careprogramstatusperiodChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [careprogramstatusperiodFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [careprogramstatusperiodHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
