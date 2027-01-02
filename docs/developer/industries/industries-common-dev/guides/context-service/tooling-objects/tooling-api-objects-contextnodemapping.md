---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1dcd3a7f81c29ad7dfacc5441071b473638eef34a45a76739badd7d5ec7c541d
title: ContextNodeMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/tooling-objects/tooling-api-objects-contextnodemapping.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextnodemapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45926cf8a6e9eebd31ffc72e81dbce09c1f42e2ea9cba81e2619ef3a001c11a5
products:
  - Industry Solutions
---

# ContextNodeMapping

Represents the relationship between the node in the context and values in the input schema. This object is available in API version 59.0 and later.


## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### ContextMappingId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The context mapping record that's associated with the context node mapping.

  This field is a relationship field.

- **Relationship Name**: ContextMapping
- **Relationship Type**: Lookup
- **Refers To**: ContextMapping

### ContextNodeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The context node record associated with this context node mapping.

  This field is a relationship field.

- **Relationship Name**: ContextNode
- **Relationship Type**: Lookup
- **Refers To**: ContextNode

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

### Object

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the object used for the mapping.

### InheritedFrom

- **Type**: string
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The name of the parent context node mapping that's used to derive the current context node mapping. This field is available in API version 60.0 and later.

### MappedContextDefinition

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The API name of the context definition when context-to-context mappings exist. This field is available in API version 61.0 and later.
