---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b74bc8738ba571a84e8f6d51cf05b82be68025d3570f56fea51cdfabc690871
title: PathAssistantStepItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-pathassistantstepitem.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-pathassistantstepitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9676b9649230d284e0896c309e0039320ee8e0c17786b3a07c7a8ca971762d9b
products:
  - Salesforce Platform
---

# PathAssistantStepItem

Represents layout or guidance details for a step on a Path.

## Version

Introduced in API version 36.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Fields

### ItemId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** A foreign key field pointing to the `Type` field that represents either the layout (if `Type` is set to `Layout`) or the PathAssistantStepInfo (if `Type` is set to `Information`) of this guidance detail.
- **Relationship name:** Item
- **Relationship type:** polymorphic
- **Refers to:** SummaryLayout, [PathAssistantStepInfo](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-pathassistantstepinfo.html)

### PathAssistantId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** ID of the PathAssistant related to this step.
- **Relationship name:** PathAssistant
- **Relationship type:** masterdetail
- **Refers to:** [PathAssistant](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-pathassistant.html)

### PicklistMasterId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### Type

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of data that `ItemId` refers to.

Valid values are:

- `Information`
- `Layout`
- **Possible values:**
  - **Layout** — Layout
  - **Information** — Information

