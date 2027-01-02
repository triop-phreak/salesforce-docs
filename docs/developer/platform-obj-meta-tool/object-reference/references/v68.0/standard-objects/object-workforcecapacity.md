---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05eab6a351eff18507593077aa96b98840d9bf161f62be4535f97c0881ddb062
title: WorkforceCapacity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-workforcecapacity.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workforcecapacity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce6c2d6405a1f1022a6f949e0c77875f4b4aaa57701846a0453fb0d7a1fc4945
products:
  - Salesforce Platform
---
# WorkforceCapacity

Represents the time series for actual or forecasted workforce allocation.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The org must have the Workforce Engagement license. To view, create, edit, and delete records, the user must have the Workforce Engagement Analyst permission set.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Additional information about the planning.

### EndDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The end date and time of the planning.

### FeatureType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 68.0

### IsOmni

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 53.0
- **Description:** Derived from isOmni field on Workload object. Indicates that the workload is Omni-based. If workload is null, the field value defaults to `false`.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the plan.

### PlanType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 54.0
- **Description:** The type of capacity plan.
- **Possible values:**
  - **Intraday** — Intraday — The plan shows intraday management.
  - **LongTerm** — LongTerm — The plan predicts the required number of full-time employees (FTEs).
  - **ShortTerm** — ShortTerm — The plan predicts the required number of shifts.

### StartDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The start date and time of the planning.

### TimeZone

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 56.0
- **Description:** The time zone associated with the capacity plan. Possible values are the time zones supported by Workforce Engagement.

### WorkloadId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The foreign key to the Workload object.

This is a relationship field.
- **Relationship name:** Workload
- **Relationship type:** relationship
- **Refers to:** [Workload](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workload.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WorkforceCapacityOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [WorkforceCapacityShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

