---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3db7b2289ad54705361b285fdf19e4a1b977b860558490a70eb28f29b3b2c957
title: PersnlRcmdrDcsnOptAttrVal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-persnlrcmdrdcsnoptattrval.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-persnlrcmdrdcsnoptattrval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5fa4e84d7e1c4a57bcaaa625416027c859c776f1d193c3dbdb1824938b0f536c
products:
  - Salesforce Platform
---
# PersnlRcmdrDcsnOptAttrVal

## Version

Introduced in API version 67.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### PersnlRcmdrDcsnOptAttrValDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** PersnlRcmdrDcsnOptAttrValDef
- **Relationship type:** relationship
- **Refers to:** PersnlRcmdrDcsnOptAttrValDef

### PersnlRcmdrDcsnOptionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** PersnlRcmdrDcsnOption
- **Relationship type:** masterdetail
- **Refers to:** [PersnlRcmdrDcsnOption](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-persnlrcmdrdcsnoption.html)

### PersonalizationAttributeEnum

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### PersonalizationAttributeId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** PersonalizationAttribute
- **Relationship type:** relationship
- **Refers to:** PersonalizationAttribute

### Value

- **Type:** textarea
- **Properties:** Nillable

