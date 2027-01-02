---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65418a79081905b9c328822104bebd3550eb5b3ab612b50d59ea132f3a009ffd
title: LifeSciStageValueCond
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescistagevaluecond.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescistagevaluecond.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8400bfb4b237f286e46f6f59c3f61f414259b59404afe02320314f2b4b1c011
products:
  - Life Sciences
---

# LifeSciStageValueCond

Represents a logical expression for showing a stage value in a workflow. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CompositeKey

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Composite key used to determine if the stage value condition is unique.

### LifeSciStageValueId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The value of the stage path associated with the stage value condition.

  This field is a relationship field.

- **Relationship Name**: LifeSciStageValue
- **Relationship Type**: Master-detail
- **Refers To**: LifeSciStageValue (the master object)

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the stage value condition record.

### ObjectFieldName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The field to evaluate.

### ObjectFieldValue

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The value evaluated by the condition.

### Operator

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The operator for the condition.
- **Possible values**:

  - `Equals`
  - `NotEquals`
  - `In`
  - `NotIn`
  - `EqualsNull`
  - `NotEqualsNull`

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: An external ID from the source system for data integrations.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the source system for data integrations.
