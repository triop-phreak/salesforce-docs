---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3b2e37633382f7c673f13a05ab57c58be44977f64500b01d0a646639ec72f0b
title: ResearchStudyRndmBlockSlot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-researchstudyrndmblockslot.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-researchstudyrndmblockslot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa9e73ececf5c47e39a835bdc5ba16ceb550f576c0693ebe7ba040c84339cade
products:
  - Life Sciences
---

# ResearchStudyRndmBlockSlot

Represents the individual randomization block items corresponding to a Research Study Randomization Block This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ItemAssignmentStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the research study randomization block item.
- **Possible values**:

  - `Abandoned`
  - `Assigned`
  - `Available`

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
- **Description**: The name of the research study randomization block slot.

### ResearchStudyCmprGroupId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The research study comparison group associated with the research study randomization block item.

  This field is a relationship field.

- **Relationship Name**: ResearchStudyCmprGroup
- **Refers To**: ResearchStudyCmprGroup

### RsrchStdyRandomizationBlkId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The research study randomization block associated with the research study randomization block item.

  This field is a relationship field.

- **Relationship Name**: RsrchStdyRandomizationBlk
- **Relationship Type**: Master-detail
- **Refers To**: RsrchStdyRandomizationBlock (the master object)

### SequenceNumber

- **Type**: int
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The sequence number of the research study randomization block item.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ResearchStudyRndmBlockSlotChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [ResearchStudyRndmBlockSlotFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ResearchStudyRndmBlockSlotHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ResearchStudyRndmBlockSlotOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [ResearchStudyRndmBlockSlotShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
