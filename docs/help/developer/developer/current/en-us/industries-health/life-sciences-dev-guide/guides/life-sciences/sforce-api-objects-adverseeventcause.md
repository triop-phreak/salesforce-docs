---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e72c16e2941e003c4738fb162ae86b058a6d373922a2fad41db962a1aac8ec6
title: AdverseEventCause
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-adverseeventcause.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-adverseeventcause.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1721d9e2a5feeb4f8df3eecda2bb7072df8fcc57dbd8cff6645c39d127f65bae
products:
  - Life Sciences
---

# AdverseEventCause

Describes the entity that is suspected to have caused the adverse event. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdverseEventEntryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The adverse incident associated with the adverse incident cause.

  This field is a relationship field.

- **Relationship Name**: AdverseEventEntry
- **Relationship Type**: Master-detail
- **Refers To**: AdverseEventEntry (the master object)

### AssessmentMethodCodeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The assessment method code associated with the adverse incident cause.

  This field is a polymorphic relationship field.

- **Relationship Name**: AssessmentMethodCode
- **Refers To**: CodeSet, CodeSetBundle

### AuthoredById

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The person who has authored the adverse incident cause.

  This field is a polymorphic relationship field.

- **Relationship Name**: AuthoredBy
- **Refers To**: Account, Contact, HealthcareFacility, HealthcarePractitionerFacility, ResearchStudyCandidate, User

### CauseCodeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The code of the adverse incident cause.

  This field is a polymorphic relationship field.

- **Relationship Name**: CauseCode
- **Refers To**: CodeSet, CodeSetBundle

### CauseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The cause of the adverse event.

  This field is a polymorphic relationship field.

- **Relationship Name**: Cause
- **Refers To**: CareRegisteredDevice, Medication, MedicationStatement, PatientImmunization, PatientMedicalProcedure, ResearchStudy

### DrugAdministrationStartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Captures the date the drug administration started. This field is available in API version 69.0 and later.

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
- **Description**: The name of the research study.

### Probability

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the probability of the cause to have been the reason for the adverse incident.
- **Possible values**:

  - `Certain`
  - `Likely`
  - `Possible`
  - `Unlikely`
  - Conditional or Classified
  - Unassessable or Unclassifiable

### ProductionBatchId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the production batch or lot associated with the affected product. This field is available in API version 69.0 and later.

  This field is a relationship field.

- **Relationship Name**: ProductionBatch
- **Refers To**: ProductionBatch

### ProductionBatchNumber

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the batch number displayed on the affected product, label, container, or packaging. The value is stored exactly as reported. This field is available in API version 69.0 and later.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdverseEventCauseChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [AdverseEventCauseFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [AdverseEventCauseHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
