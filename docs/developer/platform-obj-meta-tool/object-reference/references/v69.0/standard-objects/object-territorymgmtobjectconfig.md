---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdfea0fd519a32b3eab6399f010038bb74b6426bf0d81a5ecfca1b0ddbcf24eb
title: TerritoryMgmtObjectConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-territorymgmtobjectconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territorymgmtobjectconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff31dacd9c74dd196ae16a8fad123b99684a9e0732c1f4bd8a88294eb1eae7b6
products:
  - Salesforce Platform
---
# TerritoryMgmtObjectConfig

Represents territory management settings and defaults for a particular object.

## Version

Introduced in API version 56.0.

## Supported Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Only standard and partner users can access this object.

## Fields

### DefaultAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The default access level of the defined object for all territories.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The API name.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language used in the org where the territory model was created.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The readable label for this entity.

### Object

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The name of the Enterprise Territory Management object.
- **Possible values:**
  - **Lead** — Lead

### State

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The state of the supported object.

