---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6522f80786b19ca140fd798c9a001b286242aaf4e756cb7aa2b3ccf607c68847
title: ActionPlanTemplateVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-actionplantemplateversion.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actionplantemplateversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1ad70d03e61c75d3aaaa282336f6d8276e3fedb65cdb10e4965f82146870a92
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

