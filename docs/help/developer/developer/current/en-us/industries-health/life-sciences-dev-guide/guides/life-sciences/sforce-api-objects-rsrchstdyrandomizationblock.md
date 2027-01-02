---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 507945b11b6bd92e171279cd1424f64c7699352b44fa87ad58c5f1187ba7219e
title: RsrchStdyRandomizationBlock
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-rsrchstdyrandomizationblock.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-rsrchstdyrandomizationblock.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2aa95528d2b3a259bab221f2a691aec5575f74b0a71b93baa27dc4f74fc29d5b
products:
  - Life Sciences
---

# RsrchStdyRandomizationBlock

Represents the details of a block that’s generated through the parameters specified in the research study randomization. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CurrentBlockItemSeqNumber

- **Type**: int
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The sequence number of the item in the research study randomization block.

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
- **Description**: The name of the research study randomization block.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the object assigned to the territory.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ResearchStdyRandomizationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The research study randomization associated with the research study randomization block.

  This field is a relationship field.

- **Relationship Name**: ResearchStdyRandomization
- **Refers To**: ResearchStdyRandomization

### RsrchStdyRndmCriteriaSrcId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The Research study criteria source associated with the research study randomization block.

  This field is a polymorphic relationship field.

- **Relationship Name**: RsrchStdyRndmCriteriaSrc
- **Refers To**: CareProgramSite, RsrchStdyRandomizationCrit, devopsimpkg11\_\_CardFrameworkConfiguration\_\_c, devopsimpkg11\_\_DRBatchQueue\_\_c, devopsimpkg11\_\_DRBulkData\_\_c, devopsimpkg11\_\_DREncryption\_\_c, devopsimpkg11\_\_DRWorker\_\_c, devopsimpkg11\_\_Interface_DRGeneric\_\_c, devopsimpkg11\_\_TestResult\_\_c, devopsimpkg11\_\_TriggerSetup\_\_c, devopsimpkg11\_\_UISettings\_\_c, devopsimpkg11\_\_VlocityDataPack\_\_c, devopsimpkg11\_\_VlocityDocuSignTemplate\_\_c, devopsimpkg11\_\_VlocityErrorLogEntry\_\_c, devopsimpkg11\_\_VlocityScheduledJob\_\_c, devopsimpkg11\_\_VlocityTrackingEntry\_\_c

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the research study randomization block.
- **Possible values**:

  - `AllocationComplete`—Allocation Complete
  - `Available`
  - `InProgress`—In Progress

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [RsrchStdyRandomizationBlockChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [RsrchStdyRandomizationBlockFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [RsrchStdyRandomizationBlockHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [RsrchStdyRandomizationBlockShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
