---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a653df29ce0efff711c2ad944e05230b660b33d45d933d39e16169f7f898500
title: ContextTag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/tooling-objects/tooling-api-objects-contexttag.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contexttag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 956c40ceaa707516e5fd57bd00415c44bde06cec4a582d0d4a6684ed70beeba4
products:
  - Industry Solutions
---

# ContextTag

Represents a shortened name of an attribute or node instead of its fully qualified tag structure name. This object is available in API version 59.0 and later.


## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### ContextAttributeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The context attribute record that's associated with the context tag.

  This field is a relationship field.

- **Relationship Name**: ContextAttribute
- **Relationship Type**: Lookup
- **Refers To**: ContextAttribute

### ContextNodeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The context node record that's associated with the context tag.

  This field is a relationship field.

- **Relationship Name**: ContextNode
- **Relationship Type**: Lookup
- **Refers To**: ContextNode

### Title

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The name of the context tag.

### InheritedFrom

- **Type**: string
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The name of the parent context tag that's used to derive the current context tag. This field is available in API version 60.0 and later.
