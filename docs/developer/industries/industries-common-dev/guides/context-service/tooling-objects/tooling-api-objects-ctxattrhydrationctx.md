---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12726721585d43212d2733d47ab0ba85eb5361905e98842f488cc24041813965
title: CtxAttrHydrationCtx
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/tooling-objects/tooling-api-objects-ctxattrhydrationctx.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-ctxattrhydrationctx.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86190f09a66b24c739850b93d6a3e5ade8e35299f91643af5e47400b479369eb
products:
  - Industry Solutions
---

# CtxAttrHydrationCtx

Represents the queries that fetch the data for a chosen attribute from the input schema for context-to-context mapping This object is available in API version 61.0 and later.


## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### ContextAttributeMappingId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The context attribute mapping record that's associated with the attribute hydration detail.

  This field is a relationship field.

- **Relationship Name**: ContextAttributeMapping
- **Relationship Type**: Master-detail
- **Refers To**: ContextAttributeMapping (the master object)

### ContextQueryAttribute

- **Type**: string
- **Properties**: Create, Filter, Sort, Update
- **Description**: The attribute in context definition that's the source of context hydration.

### InheritedFrom

- **Type**: string
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The name of the parent CtxAttrCtxHydrationDetail that's used to derive the current CtxAttrCtxHydrationDetail.
