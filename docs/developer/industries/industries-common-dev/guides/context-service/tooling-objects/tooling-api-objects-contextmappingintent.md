---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06ecc2daf4bf0fb1c641fb0d782a0bad5db2729add227c063d34d3cec4e1ed61
title: ContextMappingIntent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/tooling-objects/tooling-api-objects-contextmappingintent.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextmappingintent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4cd3f235ff26a4907903f1993046da9d9aaf83e0948b00647fdb305be1a91e37
products:
  - Industry Solutions
---

# ContextMappingIntent

Represents the purpose associated to a context mapping. This object is available in API version 61.0 and later.


## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### ContextMappingId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The context mapping that's associated with usage intent.

  This field is a relationship field.

- **Relationship Name**: ContextMapping
- **Relationship Type**: Master-detail
- **Refers To**: ContextMapping (the master object)

### MappingIntent

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the purpose to identify the type of context mapping required.
- **Possible values**:

  - `association`—Association
  - `hydration`—Hydration
  - `persistence`—Persistence
  - `translation`—Translation
