---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bac4fe655f51c1b02cf560b5535ed5f3c66d4bc72761c8fd3aa48a63a221c330
title: ActionPlanTemplateVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-actionplantemplateversion.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actionplantemplateversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d9cdb521e93d553852f313a9538b543760bed3669781bb6031c18d1eb3f4f14
products:
  - Salesforce Platform
---

# ActionPlanTemplateVersion

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionPlanTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** ActionPlanTemplate
- **Relationship type:** masterdetail
- **Refers to:** [ActionPlanTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actionplantemplate.html)

### ActivationDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort

### InactivationDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the ActionPlanTemplateVersion.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

### Version

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Sort

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ActionPlanTemplateVersionChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 63.0.

