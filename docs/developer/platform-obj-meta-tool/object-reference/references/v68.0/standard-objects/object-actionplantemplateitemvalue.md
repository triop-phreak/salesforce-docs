---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 488fa4682f52ee5f9c05e413134fbc3b6c3ffbd0080286c86624057ae93e7a54
title: ActionPlanTemplateItemValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-actionplantemplateitemvalue.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actionplantemplateitemvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17b87957557748d38723dd3862d6ae25de696349bcea4a47e2613b687f8a22d1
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

