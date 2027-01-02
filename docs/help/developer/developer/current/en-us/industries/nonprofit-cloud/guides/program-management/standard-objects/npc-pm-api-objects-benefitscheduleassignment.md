---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e71044e75e7cbe6db80b6a7c7dc2bc6c818f4bddc25ca6fe1c7777be0db20f2
title: BenefitScheduleAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/standard-objects/npc-pm-api-objects-benefitscheduleassignment.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/npc-pm-api-objects-benefitscheduleassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 080bf7b38f229d35722bcc529bc47d16841b508b32f30f8239934b46f68964e1
products:
  - Public Sector
---

# BenefitScheduleAssignment

Represents the junction between Benefit Schedule and Benefit Assignment objects. This object is available in API version 59.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

## Fields

### BenefitAssignmentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The benefit assignment associated with the benefit schedule.

  This field is a relationship field.

- **Relationship Name**: BenefitAssignment
- **Relationship Type**: Lookup
- **Refers To**: BenefitAssignment

### BenefitScheduleId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The benefit schedule to which benefit participants are being assigned.

  This field is a relationship field.

- **Relationship Name**: BenefitSchedule
- **Relationship Type**: Master-Detail
- **Refers To**: BenefitSchedule

### EndDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The end date and time of the participant's assignment to the benefit schedule.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the benefit schedule assignment.

### StartDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The start date and time of the participant's assignment to the benefit schedule.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [BenefitScheduleAssignmentChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [BenefitScheduleAssignmentFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [BenefitScheduleAssignmentHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [BenefitScheduleAssignmentOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [BenefitScheduleAssignmentShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
