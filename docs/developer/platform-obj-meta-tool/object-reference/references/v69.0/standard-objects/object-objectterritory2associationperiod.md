---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff3f47a21460229fa1c1a76ea67d991dd8c72c2c09b3858491116a557ba9f8e3
title: ObjectTerritory2AssociationPeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-objectterritory2associationperiod.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-objectterritory2associationperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 204474f0eeb2fd6ca5619ac4381417f74e95d203555d2059b599f2d4c5d2b47c
products:
  - Salesforce Platform
---
# ObjectTerritory2AssociationPeriod

Represents a time-bounded association between a record and a territory, defined by a start date, end date, and status. Links an object record to a specific territory for a designated period.

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date when the association period between the object and the territory ends.

### ObjectId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. Record associated with the territory for this period, such as an Account. This is a polymorphic relationship field.
- **Relationship name:** Object
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), FTestMain

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The date when the association period between the object and the territory begins.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Required. Categorizes the current state of the association period between the object and the territory. The possible values are:
- Pending
- Active
- Completed


### Territory2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. The Territory2 record to which the object is associated for this period. This is a relationship field.
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

