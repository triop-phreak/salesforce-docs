---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5187f6f8d9747637ed268715b3092bc1707cea0f2ee8994d90809811d69c563
title: ContextNode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/tooling-objects/tooling-api-objects-contextnode.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextnode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 364a34037615ace7eef2f6bf6c262a71971d06ee4f46cdf6b0f8fb7b04627a5a
products:
  - Industry Solutions
---

# ContextNode

Represents information about the structure of the nodes within the context. Within a structure, each node can have other nodes related to them and attributes to describe the object. A hierarchy for the nodes can also be defined here. This object is available in API version 59.0 and later.


## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### CanonicalNodeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The canonical node associated with the context node.

  This field is a relationship field.

  This field is available in API version 61.0 and later.

- **Relationship Name**: CanonicalNode
- **Refers To**: ContextNode

### ContextDefinitionVersionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The context definition version record associated with the context node.

  This field is a relationship field.

- **Relationship Name**: ContextDefinitionVersion
- **Relationship Type**: Lookup
- **Refers To**: ContextDefinitionVersion

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The description of the context node.

### DisplayName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The display name of the context node. This field is available in API version 61.0 and later.

### InheritedFrom

- **Type**: string
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The name of the parent context node that's used to derive the current context node. This field is available in API version 60.0 and later.

### IsCustomMappingAllowed

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the attribute can be mapped to a source attribute in an extended context definition (`true`) or not (`false`).
- **Default value**: `false`

### IsTransposable

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the data in the Context Node record can be converted to field names (true) or not (false).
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
- **Description**: The name of the context node.
