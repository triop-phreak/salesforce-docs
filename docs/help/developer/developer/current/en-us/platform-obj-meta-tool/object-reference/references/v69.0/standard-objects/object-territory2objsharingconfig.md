---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95a38984d7b90dcd77a669f878d87a853094a2269ad64287cb65480b9448514b
title: Territory2ObjSharingConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-territory2objsharingconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2objsharingconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 722b4646e861c4cdcc922011d2e269a7292c413b41ae337909a1d813a2fb2996
products:
  - Salesforce Platform
---
# Territory2ObjSharingConfig

Represents the sharing access level of objects assigned to a particular territory.

## Version

Introduced in API version 56.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- Only standard and partner users can access this object. Any standard or partner user can view object sharing configuration records in an active model. Users without the Manage Territories permission can’t view territory records in the

Planning

Archived

## Fields

### AccessLevel

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort, Update
- **Description:** The access level of the object for the particular territory.

### Territory2Id

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The territory on which the access level is defined.

This field is a relationship field.
- **Relationship name:** Territory2
- **Relationship type:** masterdetail
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

### TerritoryMgmtObjectConfigId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The object configuration record the territory access level is related to.

This field is a relationship field.
- **Relationship name:** TerritoryMgmtObjectConfig
- **Relationship type:** relationship
- **Refers to:** [TerritoryMgmtObjectConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territorymgmtobjectconfig.html)

