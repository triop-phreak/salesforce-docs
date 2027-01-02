---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db38a51b776b06d692f3e9ad5dbfbf43e814633d959856d9f25c0b1f16a3e256
title: GenAiPlannerFunctionDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-genaiplannerfunctiondef.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-genaiplannerfunctiondef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a76e7857272bec4eb490c401208cc06542205672514555fe301ac09fdeaea50a
products:
  - Salesforce Platform
---

# GenAiPlannerFunctionDef

Represents a relationship between the agent planner service and agent actions.

## Version

Introduced in API version 59.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, Agents must be enabled in your org.

## Fields

### PlannerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** This field is a relationship field.
- **Relationship name:** Planner
- **Relationship type:** masterdetail
- **Refers to:** [GenAiPlannerDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-genaiplannerdefinition.html)

### Plugin

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** A set of actions that contextualize the agent planner service.

