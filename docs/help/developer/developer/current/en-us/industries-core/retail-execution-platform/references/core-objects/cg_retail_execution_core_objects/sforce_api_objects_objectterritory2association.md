---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5de39bd2a1479dd173c36502640322a83a5da1cf09bc1d0dedde5ad12ba6af3
title: ObjectTerritory2Association
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_objectterritory2association.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_objectterritory2association.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30dcc0f79dd36229238fb578bfe4cfa3d344a38155b3473dba9a265773e71b09
products:
  - Consumer Goods
---
# ObjectTerritory2Association

Represents an association (by assignment) between a territory and an object record such as an account or a lead.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `upsert()`

## Fields

### AssociationCause

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort

**Description:** The means by which the record was associated with the territory. User interface field label is Method . Possible values are: Territory2AssignmentRule —Territory assignment rule association Territory2Manual —Manual association

Possible values are:

-   `Territory2AssignmentRule`
-   `Territory2Manual`

### ObjectId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the object assigned to the territory. Object Availability Account API version 30.0 and later Lead API version 55.0 and later. This is a polymorphic relationship field.

**Relationship Name:** Object

**Relationship Type:** Lookup

**Refers To:** Account, Lead

### SobjectType

**Type:** picklist

**Properties:** Filter, Group, Nillable, Restricted picklist, Sort

**Description:** The type of the object. Possible values are: Account Lead

Possible values are:

-   `Account`

### Territory2Id

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the territory that the record is assigned to. This is a relationship field.

**Relationship Name:** Territory2

**Relationship Type:** Lookup

**Refers To:** Territory2
