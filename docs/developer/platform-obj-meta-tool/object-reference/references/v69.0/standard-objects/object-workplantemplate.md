---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fbfd35fa2d0bead3cd389b77a9851640b805a9327422013cc2f06962b8c13e4
title: WorkPlanTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-workplantemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workplantemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81c38267bc169507382e04226305a3d65c2191c470b6a8b508b5c4b89e88cb82
products:
  - Salesforce Platform
---
# WorkPlanTemplate

Represents a template for a work plan.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The description of the work plan template.

### EstimatedDurationInMinutes

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Controls whether the specific template is available for application (`true`) or not (`false`). Default is `false`. Label is Active.

### IsDurationFromWorkStepTemplate

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### IsWorkStepSequenceEnforced

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The user-defined name of the work plan template.

### RelativeExecutionOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The relative execution order for sorting the work plan when it’s applied to the work order or work order line item. Only positive integers are supported.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WorkPlanTemplateChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [WorkPlanTemplateFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [WorkPlanTemplateHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [WorkPlanTemplateOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [WorkPlanTemplateShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

