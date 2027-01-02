---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e889ab912c7e2e82c742a544baa1630f36ecd4b2454c6329b56b3c56d3da8df2
title: ContextAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/tooling-objects/tooling-api-objects-contextattribute.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b763627d8b5651d2a98ac3173da2517a3aea9f0d471373f9fe191312d5a63165
products:
  - Industry Solutions
---

# ContextAttribute

Represents information about an attribute used to describe a context node. Each node can have one or many attributes associated with it. This object is available in API version 59.0 and later.


## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### ContextNodeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The context node record that's associated with the context attribute.

  This field is a relationship field.

- **Relationship Name**: ContextNode
- **Relationship Type**: Lookup
- **Refers To**: ContextNode

### DataType

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the type of data that's stored in the context attribute.
- **Default value**: `string`
- **Possible values**:

  - `boolean`Boolean
  - `currency`—Currency
  - `date`—Date
  - `datetime`—Datetime
  - `lookup`—Lookup
  - `number`—Number
  - `percent`—Percent
  - `picklist`—Picklist
  - `reference`—Reference
  - `string`—String

### DomainSet

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The list of node references to show a parent-child relationship between nodes in a definition.

### FieldType

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: List of node references to depict parent/child relation between the nodes in a definition
- **Default value**: `input`
- **Possible values**:

  - `input`—INPUT
  - `inputoutput`—INPUTOUTPUT
  - `output`—OUTPUT

### IsKey

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the attribute is a key attribute in the node (true) or not (false).
- **Default value**: `false`

### IsLocalizationDisabled

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the context attribute is to be localized or not

  This field is available in API version 68.0 and later.

- **Default value**: `false`

### IsTransient

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates if an attribute must be skipped in context persistence.
- **Default value**: `false`

### IsValue

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates the attribute that identifies as a value in a node.
- **Default value**: `false`

### ManageableState

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Indicates the manageable state of the specified component that is contained in a package.
- **Possible values**:

  - `beta`—Managed-Beta
  - `deleted`—Managed-Proposed-Deleted
  - `deprecated`—Managed-Proposed-Deprecated
  - `deprecatedEditable`—SecondGen-Installed-Deprecated
  - `installed`—Managed-Installed
  - `installedEditable`—SecondGen-Installed-Editable
  - `released`—Managed-Released
  - `unmanaged`—Unmanaged

### Title

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The name of the context attribute.

### InheritedFrom

- **Type**: string
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The name of the parent attribute that's used to derive the current attribute. This field is available in API version 60.0 and later.
