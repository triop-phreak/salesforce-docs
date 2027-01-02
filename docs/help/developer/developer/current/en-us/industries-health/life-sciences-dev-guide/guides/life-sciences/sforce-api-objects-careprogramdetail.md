---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68fab66ec75256d09cf80000f957a010202a6be071406f390dac412385b90dcb
title: CareProgramDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-careprogramdetail.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-careprogramdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad5384cebea472039894444a3636f9093c392eff4a8a13f1ebda2fe109309fef
products:
  - Life Sciences
---

# CareProgramDetail

Represents the detail records related to the care program. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CareProgramId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The care program that the specified detail is related to.

  This field is a relationship field.

- **Relationship Name**: CareProgram
- **Relationship Type**: Master-detail
- **Refers To**: CareProgram (the master object)

### DetailRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The detail of the specified type, associated with the specified care program.

  This field is a polymorphic relationship field.

- **Relationship Name**: DetailRecord
- **Refers To**: CodeSet, CodeSetBundle, OmniProcess

### DetailSubtype

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The subtype of the care program detail.

### DetailType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The type of detail specified in the Detail Record field for the specified care program.
- **Possible values**:

  - `CarePlanTemplate`—Care Plan Template
  - `ClassificationCode`—Classification Code
  - `ConditionCode`—Condition Code
  - `Focus`
  - `KeywordCode`—Keyword Code
  - `Label`
  - `OmniProcess`—Omni Process
  - `RegionCode`—Region Code
  - `Result`
  - `StudyDesignCode`—Study Design Code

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
- **Description**: The name of the care program detail.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CareProgramDetailChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [CareProgramDetailFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [CareProgramDetailHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
