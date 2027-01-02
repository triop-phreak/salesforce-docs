---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88423fe097c20199a090943a33cf54c3e2ffbde10915cca78eb969e2e962d494
title: AdverseEventAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-adverseeventaction.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-adverseeventaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0567014aaa21c8ab684d5fad8585591f94556d1619192dc533745712bd519074
products:
  - Life Sciences
---

# AdverseEventAction

Preventive actions that contributed to avoiding the adverse event or Ameliorating actions taken after the adverse event occured in order to reduce the extent of harm. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionCodeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The code of the adverse incident action.

  This field is a polymorphic relationship field.

- **Relationship Name**: ActionCode
- **Refers To**: CodeSet, CodeSetBundle

### ActionReferenceId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The reference of the action that caused the adverse incident.

  This field is a polymorphic relationship field.

- **Relationship Name**: ActionReference
- **Refers To**: DiagnosticSummary, Medication, MedicationRequest, PatientImmunization, PatientMedicalProcedure

### ActionType

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifes the type of action that contributed to the adverse incident.
- **Default value**: `Preventive`
- **Possible values**:

  - `Mitigative`
  - `Preventive`

### AdverseEventEntryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The parent adverse incident associated with the action.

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

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdverseEventActionChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [AdverseEventActionFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [AdverseEventActionHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
