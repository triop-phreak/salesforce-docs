---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77cef58c20befe83e09883bbf22b623ac660e109a7fe97d1d35028beca90f99f
title: FlowOrchestrationInstRelaObj
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-floworchestrationinstrelaobj.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-floworchestrationinstrelaobj.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b95c35d16d08b4d449ec22c6fb28ce131f1202013b584a4f6b2b4a4adc1d17a
products:
  - Financial Services
---

# FlowOrchestrationInstRelaObj

Represents a junction between a flow orchestration instance and a related object. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### FlowOrchestrationInstanceId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The run-time instance of an orchestration.

  This field is a relationship field.

- **Relationship Name**: FlowOrchestrationInstance
- **Relationship Type**: Lookup
- **Refers To**: FlowOrchestrationInstance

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
- **Description**: The name of the Flow orchestration instance related record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the user who created the relationship record.

  This is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### PntFlowOrchstrtnInstRelaObjId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The parent flow orchestration instance associated with this record.

  This field is a relationship field.

- **Relationship Name**: PntFlowOrchstrtnInstRelaObj
- **Relationship Type**: Lookup
- **Refers To**: FlowOrchestrationInstRelaObj

### RelatedObjectId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The object for which the flow orchestration instance run was initiated.

  This field is a polymorphic relationship field.

- **Relationship Name**: RelatedObject
- **Relationship Type**: Lookup
- **Refers To**: ApplicationForm, PartyProfile

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the orchestration run.
- **Possible values**:

  - `Completed`
  - `FinishedWithErrors`—Finished with errors
  - `FixExceptions`—Fix Exceptions
  - `InProgress`—In Progress
  - `Restarted`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [FlowOrchestrationInstRelaObjChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [FlowOrchestrationInstRelaObjFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [FlowOrchestrationInstRelaObjHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [FlowOrchestrationInstRelaObjOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [FlowOrchestrationInstRelaObjShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
