---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a341302592e75210bd8a6c1b4c63732336b0eca316468121a3b7fe44a6dfdca
title: LifeSciStageOperationCondn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescistageoperationcondn.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescistageoperationcondn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09bcbe4616a40f596dbd79a0b3a4342a5fbfc9ed00a5152b3a1829e8ec47a301
products:
  - Life Sciences
---

# LifeSciStageOperationCondn

Represents a logical expression for applying an operation in a workflow. This object is available in API version 65.0 and later.

{% include "../../../shared/partials/resource-disclaimers-apis.md" %}

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LifeSciStageOperationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Required. The stage operation associated with the stage operation condition.

  This field is a relationship field.

- **Relationship Name**: LifeSciStageOperation
- **Relationship Type**: Master-detail
- **Refers To**: LifeSciStageOperation (the master object)

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Required. The name of the stage operation condition record.

### ObjectFieldName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The field to evaluate.

### ObjectFieldValue

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The value evaluated by the condition.

### Operator

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Required. The operator for the condition.
- **Possible values**:

  - `Equals`
  - `EqualsNull`
  - `In`
  - `NotEquals`
  - `NotEqualsNull`
  - `NotIn`

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: An external ID from the source system for data integrations.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the source system for data integrations.
