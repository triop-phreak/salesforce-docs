---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7698c73641cdcca1d6a5e50bd8bda7aa86616432dfeb037e50db9a71089d544f
title: LifeSciStageOperation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescistageoperation.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescistageoperation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9941dbef38d283cd378263d7580713ba7b7adf8172339722d721830709cd0876
products:
  - Life Sciences
---

# LifeSciStageOperation

Represents the criteria to evaluate in determining the applicable permissions and available actions for a specific step in a workflow. This object is available in API version 65.0 and later.

{% include "../../../shared/partials/resource-disclaimers-apis.md" %}

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CanCreate

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the user can create a record for the object associated with the workflow (`true`) or not (`false`) based on the evaluation of condition operations.
- **Default value**: `false`

### CanDelete

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the user can delete an existing record for the object associated with the workflow (`true`) or not (`false`) based on the evaluation of condition operations.
- **Default value**: `false`

### CanEdit

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the user can edit an existing record for the object associated with the workflow (`true`) or not (`false`) based on the evaluation of condition operations.
- **Default value**: `false`

### CompoundRelationshipName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the object that the stage operation is configured for. For example, Attachment for an operation that applies to attachment records.

### LifeSciStageObjectId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The stage object associated with the stage path.

  This field is a relationship field.

- **Relationship Name**: LifeSciStageObject
- **Relationship Type**: Lookup
- **Refers To**: LifeSciStageObject

### LifeSciStageValueId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Required. The value of the stage path associated with the stage operation.

  This field is a relationship field.

- **Relationship Name**: LifeSciStageValue
- **Relationship Type**: Master-detail
- **Refers To**: LifeSciStageValue (the master object)

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Required. The name of the stage operation record.

### ParentStageOperationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the parent stage operation that this stage operation is a child of.

  This field is a relationship field.

- **Relationship Name**: ParentStageOperation
- **Relationship Type**: Lookup
- **Refers To**: LifeSciStageOperation

### Priority

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The priority of the stage operation in relation to other stage operations that can apply. A Priority of 1 indicates this operation is applied first.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: An external ID from the source system for data integrations.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the source system for data integrations.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The type of the stage operation record.
- **Possible values**:

  - `CompoundRelationship`
  - `WorkflowPath`
