---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a5e51e1c8531cc740fe9a77d6c1c6cf31788d66abb53e87adfa499b1be359c8
title: WorkStepStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-workstepstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workstepstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0a6959a6d60e6872753bd8638f5f195b8aaacd4da6f5ca61263b24725390a32
products:
  - Salesforce Platform
---
# WorkStepStatus

Represents a picklist for a status category on a work step.

## Version

Introduced in API version 49.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### ApiName

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Required. The name of the work step status.

### IsDefault

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Controls whether this status is the default value of the picklist of the corresponding status category (`true`) or not (`false`). Default is `false`.
- **Default value:** false

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Required. The label of the work step status.

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Required. The order in which the work step statuses are displayed in the status category's picklist.

### StatusCode

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status category that this status belongs to.
- **Possible values:**
  - **Completed** — Completed
  - **InProgress** — InProgress
  - **New** — New
  - **NotApplicable** — NotApplicable
  - **Paused** — Paused

