---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e42b4f457150a363f788ac5b5c6809da420f454f273f404a1a816b1e5eb53e8
title: ContextMappingConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-contextmappingconfig.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-contextmappingconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d724276ab09a90d2d1380beb4c4654fc508e6eb3ed53faeee99e274b4ce6cd2
products:
  - Financial Services
---

# ContextMappingConfig

Represents the context mapping configurations for business process types. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ContextDefinition

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The context definition that's associated with the context mapping configuration.
- **Possible values**:

  - `ClaimContext__stdctx`

### ContextMapping

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The context mapping that's associated with the context mapping configuration.
- **Possible values**:

  - `ClaimMapping`

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the claim context mapping is active (true) or not (false) in relation to the associated Context Mapping Configuration record.
- **Default value**: `false`

### UsageType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the usage type that's associated with the context mapping configuration.
- **Possible values**:

  - `Claim`
