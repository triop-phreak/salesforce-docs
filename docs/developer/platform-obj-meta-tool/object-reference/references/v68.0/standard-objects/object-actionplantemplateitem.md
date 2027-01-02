---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d42fd2c7c9ca19241da197dcb76c0e7e4fb8f1f883554526a5b3d6233d2670f9
title: ActionPlanTemplateItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-actionplantemplateitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actionplantemplateitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ea6376e9968ab191c10f62d4ae5ab69a38e2379af18c49feb2fd896e36a69ed
products:
  - Salesforce Platform
---
# ActionPlanTemplateItem

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionPlanTemplateVersionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** ActionPlanTemplateVersion
- **Relationship type:** masterdetail
- **Refers to:** [ActionPlanTemplateVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actionplantemplateversion.html)

### DisplayOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 47.0
- **Default value:** false

### IsRequired

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### ItemEntityType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the ActionPlanTemplateItem.

### UniqueName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 47.0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ActionPlanTemplateItemChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 63.0.

