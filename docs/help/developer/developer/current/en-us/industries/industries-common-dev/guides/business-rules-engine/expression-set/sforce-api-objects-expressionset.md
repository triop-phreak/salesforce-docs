---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e24b328e46a91074dd677e7eab0bf3f74043b7f8f086dfd9d5f772fd9d1e2ab
title: ExpressionSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/expression-set/sforce-api-objects-expressionset.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-expressionset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 663085b11774a016749b43be99948bea9d01bba4c0ac385d60c1e80127e9aa4f
products:
  - Industry Solutions
---

# ExpressionSet

Represents information about an expression set. An expression set performs a series of calculations using lookups and user-defined variables and constants. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApiName

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The API name of the expression set. This field is unique within your organization. This is a required field.

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description of the expression set.

### ExecutionScale

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Specifies the scale of the input that an expression set processes. The scale determines where the expression set is executed.
- **Possible values**:

  - `High`
  - `Low`

### ExpressionSetDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The expression set definition record associated with this expression set. This is a required field.

  This is a relationship field.

- **Relationship Name**: ExpressionSetDefinition
- **Relationship Type**: Lookup
- **Refers To**: ExpressionSetDefinition

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, it's possible the user only accessed this record or list view (LastReferencedDate) but didn't view it.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the expression set. This is a required field.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who currently owns this expression set.

  This is a polymorphic relationship field.

- **Default value**: the user logged in to the API to perform the create action
- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### Type

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The type of the expression set.
- **Possible values**:

  - `Custom`
  - `Standard`

### UsageType

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The type of industry that’s using the expression set.

  **note:** When Business Rules Engine is enabled for a Salesforce instance, the default value is '`Bre`’. Other usage types may be available to you depending on your industry solution and permission sets.

- **Possible values**:

  - `Bre`
