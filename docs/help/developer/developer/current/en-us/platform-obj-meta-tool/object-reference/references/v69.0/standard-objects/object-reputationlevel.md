---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 691990ad8b995bd42376f1f61e130039ad50d1926c933cd66cde0f187a890c6b
title: ReputationLevel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-reputationlevel.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-reputationlevel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b15bf0f00a404985e8a625f69df96054e168dd12ca1218d32d8a8fa10fbb881
products:
  - Salesforce Platform
---
# ReputationLevel

Represents a reputation level defined for an Experience Cloud site.

## Version

Introduced in API version 32.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available only if digital experiences is enabled in your org. Only users with permissions to create or manage an Experience Cloud site can view the ReputationPointsRule records.

## Fields

### Label

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The label for the reputation level.

### LevelNumber

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The rank of the reputation level.

### ParentId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the parent Experience Cloud site the reputation level applies to.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html), [Organization](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-organization.html)

### Threshold

- **Type:** double
- **Properties:** Filter, Sort
- **Description:** The lower limit of reputation points associated with this reputation level. The maximum number of reputation points a user can accrue is 999,999,999,999,999.

