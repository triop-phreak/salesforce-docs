---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80f61964420156270dc7184a33f2442006aab7f08b27b2edd3df8f8bd37f1d0f
title: PersonalizationRecommender
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-personalizationrecommender.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationrecommender.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c6a038a2040dcf9725f56e50231d5d44a29d80cee67fb26d2bd88afad52907d
products:
  - Salesforce Platform
---
# PersonalizationRecommender

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### ChanceToLoseThreshold

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 67.0

### ChanceToWinThreshold

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 67.0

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

### Goal

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### IsRemote

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 65.0
- **Default value:** false

### ItemDataGraphId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ItemDataGraph
- **Relationship type:** relationship
- **Refers to:** DataGraph

### LastRefresh

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### LastRefreshForCbAnlyt

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 67.0

### LastSuccRefreshForCbAnlyt

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 67.0

### LastSuccessfulRefresh

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### LatRfrshStatusForCbAnlyt

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 67.0

### LatestRefreshedStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort

### MinimumRequiredParticipants

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 67.0

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the Recommender.

### ObjectiveId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** Objective
- **Relationship type:** relationship
- **Refers to:** [PersonalizationObjective](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationobjective.html)

### PersonalizationRecommenderDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** PersonalizationRecommenderDef
- **Relationship type:** relationship
- **Refers to:** PersonalizationRecommenderDef

### PersonalizationSchemaEnum

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 67.0

### PersonalizationSchemaId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 67.0
- **Relationship name:** PersonalizationSchema
- **Relationship type:** relationship
- **Refers to:** [PersonalizationSchema](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationschema.html)

### ProfileDataGraphId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** ProfileDataGraph
- **Relationship type:** relationship
- **Refers to:** DataGraph

### ScheduleFrequencyInMinutes

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 67.0

### SourceRecordId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Relationship name:** SourceRecord
- **Relationship type:** polymorphic
- **Refers to:** [FlowRecord](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecord.html), [FlowRecordElement](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecordelement.html), [ManagedContent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-managedcontent.html)

### State

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 66.0

### Status

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort

