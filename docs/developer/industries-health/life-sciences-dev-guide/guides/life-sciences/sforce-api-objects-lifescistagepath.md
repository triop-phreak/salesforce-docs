---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23d0a82bb26dbfee3a7081f7872d4768ab652ebd2d1e3eb6f972c1a90e106e01
title: LifeSciStagePath
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescistagepath.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescistagepath.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cbe153d4291402a7f1f2017fca0b0dea36ca78c66c3dd1d59fe63336103e3e7
products:
  - Life Sciences
---

# LifeSciStagePath

Represents information about the steps associated with a workflow and the path from one step in the workflow to the next. This object is available in API version 65.0 and later.

{% include "../../../shared/partials/resource-disclaimers-apis.md" %}

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### FieldApiName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The field that specifies the steps in a workflow. This field tracks a record’s progress through a workflow.

### LifeSciStageObjectId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Required. The stage object associated with the stage path.

  This field is a relationship field.

- **Relationship Name**: LifeSciStageObject
- **Relationship Type**: Master-detail
- **Refers To**: LifeSciStageObject (the master object)

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Required. The name of the stage path record.

### Parameters

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Additional parameters in JSON format.

### ScopeType

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The scope of the stage path. Specifies how the stage path applies to stage object records.
- **Default value**: `Default`
- **Possible values**:

  - `Default`—The stage path applies to all stage object records automatically.
  - `Explicit`—The stage path applies only to records that are explicitly assigned.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: An external ID from the source system for data integrations.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the source system for data integrations.

### StageObjectRecordTypeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The record type associated with the stage path.

  This field is a relationship field.

- **Relationship Name**: StageObjectRecordType
- **Relationship Type**: Lookup
- **Refers To**: RecordType

### Status

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Required. The status of the stage path.
- **Default value**: `Active`
- **Possible values**:

  - `Active`
  - `Inactive`
