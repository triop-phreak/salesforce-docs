---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef49a72997b29c0d43c3312442fe59ab6da596aa689b48f8d9f8faaad9c54fdd
title: ObjectTerritory2AssociationPeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_objectterritory2associationperiod.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_objectterritory2associationperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 371e50b09687d8535089aa77a48d4370152ea2a8853caf5d34bf84d6dcc8421c
products:
  - Consumer Goods
---
# ObjectTerritory2AssociationPeriod

Each row of this object links a specific customer account, such as a store, with a defined territory for a given period.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `upsert()`

## Fields

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date when the ObjectTerritory2Association should be deleted. If null, the assignment is permanent.

### ObjectId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The object (e.g. Account) to be assigned to the territory

This is a polymorphic relationship field.

**Relationship Name:** Object

**Relationship Type:** Lookup

**Refers To:** Account

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The date when the ObjectTerritory2Association should be created.

### Status

**Type:** picklist

**Properties:** Filter, Group, Restricted picklist, Sort

**Description:** Pending, Active, or Completed. Status is internally set by the system via cron job transitions. Users cannot modify status via API.

Possible values are:

-   `Pending`
-   `Active`
-   `Completed`

### Territory2Id

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The territory the object will be assigned to

This is a relationship field.

**Relationship Name:** Territory2

**Relationship Type:** Lookup

**Refers To:** Territory2
