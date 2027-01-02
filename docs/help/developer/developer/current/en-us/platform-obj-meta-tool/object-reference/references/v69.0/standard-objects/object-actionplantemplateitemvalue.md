---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b7aad7a41f0702e6c17c45a8276d71575310de4944d0cc6ea5e8cde76e74f06
title: ActionPlanTemplateItemValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-actionplantemplateitemvalue.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actionplantemplateitemvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1967d150a0954e8b1e537278345ad3f2805e560beace305f1c0fa8a21b922682
products:
  - Salesforce Platform
---

# ActionPlanTemplateItemValue

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionPlanTemplateItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** ActionPlanTemplateItem
- **Relationship type:** masterdetail
- **Refers to:** [ActionPlanTemplateItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actionplantemplateitem.html)

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 47.0
- **Default value:** false

### ItemEntityFieldName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### ItemEntityType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the ActionPlanTemplateItemValue.

### ValueFormula

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ValueLiteral

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Update

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ActionPlanTemplateItemValueChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 63.0.

