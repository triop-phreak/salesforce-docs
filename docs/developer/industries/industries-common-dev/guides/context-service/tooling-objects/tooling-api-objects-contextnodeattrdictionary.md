---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea5ed9fbef40d9aa9008e6fc13bc0e5aba92d322ba644060cc35d3bc727744dd
title: ContextNodeAttrDictionary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/tooling-objects/tooling-api-objects-contextnodeattrdictionary.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextnodeattrdictionary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65c8234fec7c0bc6c1a4d36937b5cc251f00cb22f8bce41e6c615d41f2599b4e
products:
  - Industry Solutions
---

# ContextNodeAttrDictionary

Represents the relationship between the ContextNodeMapping and ContextDictionary objects as a junction table. This object is available in API version 62.0 and later.


## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### ContextAttrrDictIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The developer name of the context attribute dictionary.

### ContextNodeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the context node.

  This field is a relationship field.

- **Relationship Name**: ContextNode
- **Relationship Type**: Lookup
- **Refers To**: ContextNode

### ContextNodeMapingId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the context node mapping.

  This field is a relationship field.

- **Relationship Name**: ContextNodeMapping
- **Relationship Type**: Lookup
- **Refers To**: ContextNodeMapping

### ContextNodeTagPrefix

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The tag prefix of the context node that's used to create the unique identifier of the parent context node.
