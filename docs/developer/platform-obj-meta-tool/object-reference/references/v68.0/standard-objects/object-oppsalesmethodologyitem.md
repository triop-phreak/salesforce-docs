---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8abd8dc657ae0f5429261b1ea1776acd51da126e9777548f70b7006f9e84bba
title: OppSalesMethodologyItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-oppsalesmethodologyitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-oppsalesmethodologyitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19ea7834e70282eb3123c1b8f8e662f38116e90a599a5a01fdb0155f9fc8de42
products:
  - Salesforce Platform
---
# OppSalesMethodologyItem

Represents the scored criteria for an opportunity's associated sales methodology.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access this object turn on the `userHasSalesMethodologyEnabled`, `OrgPreferences`, `SalesMethodologyPref`, and `PipelineInspectorUser` permissions. To create, edit, or delete records, users must own the associated opportunity's parent opportunity.

  **note:** crudEnabled = `false`. This object isn't accessible via standard CRUD API calls.

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the opportunity's sales methodology stage or criteria.

### Note

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** This field stores details you enter when updating or scoring the opportunity's sales methodology stage or criteria.

### OppSalesMethodologyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. The ID of the opportunity's sales methodology.

This field is a relationship field.
- **Relationship name:** OppSalesMethodology
- **Relationship type:** masterdetail
- **Refers to:** [OppSalesMethodology](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-oppsalesmethodology.html)

### SalesMethodologyDefItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The ID of the sales methodology stage or criteria.

This field is a relationship field.
- **Relationship name:** SalesMethodologyDefItem
- **Relationship type:** relationship
- **Refers to:** [SalesMethodologyDefItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesmethodologydefitem.html)

### Value

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The value associated with the opportunity's scored sales methodology stage or criteria.

