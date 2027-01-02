---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21156f8b820ecf0b181e268083e570deed38de47c89bffa8492c28c83bc14942
title: AdverseEventSupportInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-adverseeventsupportinfo.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-adverseeventsupportinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87ba8a5cb08e0828ea3e6143089bb03efef23241111e004ec3633efa93132ae8
products:
  - Life Sciences
---

# AdverseEventSupportInfo

Supporting information relevant to the event. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdverseEventEntryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The parent adverse incident associated with the supporting information.

  This field is a relationship field.

- **Relationship Name**: AdverseEventEntry
- **Relationship Type**: Master-detail
- **Refers To**: AdverseEventEntry (the master object)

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

### SupportingInfoCodeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The code of the supporting information.

  This field is a polymorphic relationship field.

- **Relationship Name**: SupportingInfoCode
- **Refers To**: CodeSet, CodeSetBundle

### SupportingInformationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The supporting information of the adverse incident.

  This field is a polymorphic relationship field.

- **Relationship Name**: SupportingInformation
- **Refers To**: AllergyIntolerance, CareObservation, DiagnosticSummary, HealthCondition, Medication, MedicationStatement, PatientImmunization

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdverseEventSupportInfoChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [AdverseEventSupportInfoFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [AdverseEventSupportInfoHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
