---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4f0b425bc1fef1a3a3a78dcc61623cb369f7cc64cc6405182c3e1f6ac69a45f
title: CalculatedAffinity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-calculatedaffinity.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calculatedaffinity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7c1fb373b4f213bae738955552bd599a1e151ec01d3066c9fcf4dd0216b351a
products:
  - Salesforce Platform
---
# CalculatedAffinity

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### CalculatedAffinityDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** CalculatedAffinityDef
- **Relationship type:** relationship
- **Refers to:** CalculatedAffinityDef

### ContentObjectId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ContentObject
- **Relationship type:** relationship
- **Refers to:** MktDataModelObject

### DataSpaceId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** DataSpace
- **Relationship type:** relationship
- **Refers to:** DataSpace

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique name of the object in the API. The name:
- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can't include spaces
- can't end with an underscore
- can't contain 2 consecutive underscores
In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

### IsDecay

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### LookBackWindow

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the Calculated Affinity.

### ProfileDataGraphId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** ProfileDataGraph
- **Relationship type:** relationship
- **Refers to:** DataGraph

### ScoringModel

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### Status

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort

