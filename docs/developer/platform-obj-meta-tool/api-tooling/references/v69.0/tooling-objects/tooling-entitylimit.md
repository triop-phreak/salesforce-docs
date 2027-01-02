---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb21e553fe3b3638ce5c977b410b0b5869b31bd5c4a290cd453c475ce18199c9
title: EntityLimit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-entitylimit.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-entitylimit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b213d914012d6ce13ae4be473910209a7f2d24d6ad4e958b7a7ffe13a379d1d
products:
  - Salesforce Platform
---
# EntityLimit

Represents the limits for an object as displayed in the Setup UI.

## Version

Introduced in API version 34.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`

## Supported REST API Methods

`Query`

## Limitations

SOQL Limitations

SOSL Limitations

## Fields

### DurableId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier for the field. Always retrieve this value before using it, as the value isn’t guaranteed to stay the same from one release to the next. Use this field to simplify queries.

### EntityDefinitionId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** ID of the object to which these limits apply.

### Label

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The label of the object to which these limits apply.

### Max

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The maximum number of objects that the organization is allowed to have.

### Remaining

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The number of objects still available. For example, if the limit on custom objects is 100, and you create 75, this value is `25`.

### Type

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** What type of component the limit applies to:

- `ActiveLookupFilters`
- `ActiveRules`
- `ActiveValidationRules`
- `ApprovalProcesses`
- `CbsSharingRules`
- `CustomFields`
- `CustomRelationship`
- `RollupSummary`
- `SharingRules`
- `TotalRules`
- `VLookup`
- **Possible values:**
  - **CustomFields** — Custom Fields
  - **RollupSummary** — Rollup Summary Fields
  - **CustomRelationship** — Custom Relationship Fields
  - **ActiveRules** — Active Workflow Rules
  - **TotalRules** — Total Workflow Rules
  - **ApprovalProcesses** — Approval Processes
  - **ActiveLookupFilters** — Active Lookup Filters
  - **ActiveValidationRules** — Active Validation Rules
  - **VLookup** — VLOOKUP Functions
  - **CbsSharingRules** — Sharing Rules (Criteria-based Only)
  - **SharingRules** — Sharing Rules (Both Owner- and Criteria-based)
  - **ExtraFormulaFields** — Formula Fields Excluded from the Custom Field Count

