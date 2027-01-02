---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08c6583adc7eee0914d46ec700233159018133bb68c63e170eabe5ab255f645d
title: PersnlRcmdrDcsnOptAttrVal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-persnlrcmdrdcsnoptattrval.md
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

