---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1d344bad184e1ec765ab73e0dba7786c582913b93f68664812e0eb5c0b46556
title: AdverseEventContribFactor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-adverseeventcontribfactor.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-adverseeventcontribfactor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04c5646e367b07d70382f011119bac190364b74fc43650b3f74ca1f947a33970
products:
  - Life Sciences
---

# AdverseEventContribFactor

The contributing factors suspected to have increased the probability or severity of the adverse event. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdverseEventEntryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The parent adverse incident associated with the contributing factor of the incident.

  This field is a relationship field.

- **Relationship Name**: AdverseEventEntry
- **Relationship Type**: Master-detail
- **Refers To**: AdverseEventEntry (the master object)

### ContributingFactorCodeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The contributing factor of the adverse event.

  This field is a polymorphic relationship field.

- **Relationship Name**: ContributingFactorCode
- **Refers To**: CodeSet, CodeSetBundle

### ContributingFactorId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The code of the adverse event contributing factor.

  This field is a polymorphic relationship field.

- **Relationship Name**: ContributingFactor
- **Refers To**: AllergyIntolerance, CareObservation, CareRegisteredDevice, DiagnosticSummary, HealthCondition, Medication, MedicationStatement, PatientImmunization, PatientMedicalProcedure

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

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdverseEventContribFactorChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [AdverseEventContribFactorFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [AdverseEventContribFactorHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
