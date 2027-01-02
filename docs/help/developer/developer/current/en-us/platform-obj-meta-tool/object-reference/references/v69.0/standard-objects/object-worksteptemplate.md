---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f8d5c314e0e7e6ae33a119fc6a09051cd3e86b9053c9a17a0fa701ae02cd151
title: WorkStepTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-worksteptemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worksteptemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9269749d831d5bdd0a3eb423e0f15aded817245b5a87af66237f632fb9d08c30
products:
  - Salesforce Platform
---
# WorkStepTemplate

Represents a template for a work step.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### ActionDefinition

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The platform action that the work step executes. The possible values are the names of the flow and quick actions configured in your org.

### ActionType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of platform action that the work step is associated with.
- **Possible values:**
  - **Flow** — Flow
  - **QuickAction** — QuickAction

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The description of the work step template.

### EstimatedDurationInMinutes

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### Instructions

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Controls whether this work step template is active `true` or not `false`. Default is `false`.

### IsProgressControlled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### IsTimed

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The user-defined name of the work step template.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WorkStepTemplateChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [WorkStepTemplateFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [WorkStepTemplateHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [WorkStepTemplateOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [WorkStepTemplateShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

