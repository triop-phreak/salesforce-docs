---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0901d8bece7e661af677471239478ad0fe11bf63a66c65f4ca09d96bb21f02a7
title: OppSalesMethodology
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-oppsalesmethodology.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-oppsalesmethodology.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b750fd42f2bfab1e3f4537dc137bc429d60a2b5219346b4926e6903280d36da
products:
  - Salesforce Platform
---
# OppSalesMethodology

Represents the sales methodology record attached to an opportunity.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access this object turn on the `userHasSalesMethodologyEnabled`, `OrgPreferences`, `SalesMethodologyPref`, and `PipelineInspectorUser` permissions. To create, edit, or delete records, users must own the associated opportunity's parent opportunity.

  **note:** crudEnabled = `false`. This object isn’t accessible via standard CRUD API calls.

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the opportunity's sales methodology.

### OpportunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. The ID of the associated opportunity.

This field is a relationship field.
- **Relationship name:** Opportunity
- **Relationship type:** masterdetail
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### SalesMethodologyDefId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The ID of the sales methodology definition record.

This field is a relationship field.
- **Relationship name:** SalesMethodologyDef
- **Relationship type:** relationship
- **Refers to:** [SalesMethodologyDef](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesmethodologydef.html)

