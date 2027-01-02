---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c681aab71b5896197c9a163e79d76680b82df9fcaa56306f7d4cefe50e048cb8
title: ShiftStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-shiftstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shiftstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebac67464007825c4a3e19739441919bb5aae59661273c4ece56c112faf7d0ec
products:
  - Salesforce Platform
---
# ShiftStatus

Represents a shift, such as Tentative, Published, or Confirmed.

## Version

Introduced in API version 46.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### ApiName

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Uniquely identifies a picklist value so it can be retrieved without using an ID or master label.

### IsDefault

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this is the default shift status value (`true`) or not (`false`) in the picklist. Only one value can be the default value.
- **Default value:** false

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Master label for this shift status value. This display value is the internal label that does not get translated. Limit: 255 characters.

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number used to sort this value in the shift status picklist. These numbers are not guaranteed to be sequential, as some previous shift status values might have been deleted.

### StatusCode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Describes the status of the shift using static values.
- **Possible values:**
  - **Tentative** — Tentative
  - **Published** — Published
  - **Confirmed** — Confirmed

## Usage

Scheduling and dispatching service resources using shift data is not supported in API version 46.0.

