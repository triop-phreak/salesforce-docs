---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17bdcd432cf4206306add9d8074101858b02d9b800485f52f346e7eb6e7cd2d0
title: WorkPlanTemplateEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-workplantemplateentry.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workplantemplateentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aeeb52bd466a2ca0baef24c7ad42cb24f68ca4d1a5d5e3a75ab9d2815c1ae046
products:
  - Salesforce Platform
---
# WorkPlanTemplateEntry

Represents an object that associates a work step template with a work plan template.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### ExecutionOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The sequence number of when this entry is executed. Only positive values are supported.

### IsRequired

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### WorkPlanTemplateEntryNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The auto-generated number of the work plan template entry, for example, WPTE-0001.

### WorkPlanTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. The ID of the work plan template.
- **Relationship name:** WorkPlanTemplate
- **Relationship type:** masterdetail
- **Refers to:** [WorkPlanTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workplantemplate.html)

### WorkStepTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The ID of the work step template.
- **Relationship name:** WorkStepTemplate
- **Relationship type:** relationship
- **Refers to:** [WorkStepTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worksteptemplate.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WorkPlanTemplateEntryChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [WorkPlanTemplateEntryFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [WorkPlanTemplateEntryHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

