---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1120cd5d9cc219a51d2a2a98aa767e28f8bf547bf9cecf3212c02535446b51d5
title: SalesPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-salesplan.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21364c84f8f93a7476c6da3da91c8f4de7cceece2a33f2b7d57d7680cc80b673
products:
  - Salesforce Platform
---
# SalesPlan

Represents a sales plan that defines targets and configurations for a planning period, including fiscal year start and due dates, plan status, and configuration settings for plans, products, ramps, and data sources for records and users.

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available when at least one of these requirements is met:

- Sales Planning must be enabled for the org.
- Sales Planning: Pilot access must be enabled for the org.

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Free-text description providing additional context or details about the sales plan.

### DueDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Date by which the sales plan is expected to be completed or finalized.

### FiscalYearStartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The start date of the fiscal year associated with the sales plan, used to align plan periods and targets.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The name of the Sales Plan.

### PlanConfig

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Stores the configuration settings that define the structure and parameters of the sales plan.

### ProductConfig

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Stores product-related configuration settings that determine how products are incorporated into the sales plan.

### RampConfig

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Stores ramp configuration settings that define how targets or quotas are phased in over the duration of the sales plan.

### RecordDataSourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the SalesPlanDataSource record that supplies record-level data for the sales plan. This is a relationship field.
- **Relationship name:** RecordDataSource
- **Relationship type:** relationship
- **Refers to:** [SalesPlanDataSource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesplandatasource.html)

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. Categorizes the current state of the sales plan in its lifecycle.

### UserDataSourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** References the SalesPlanDataSource record that supplies user-level data for the sales plan. This is a relationship field.
- **Relationship name:** UserDataSource
- **Relationship type:** relationship
- **Refers to:** [SalesPlanDataSource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesplandatasource.html)

