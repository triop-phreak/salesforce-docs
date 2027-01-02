---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da1b6fc9128c42ce7db77ad7eb98e3adbb6e08acda72e6ed43f3c0c6257a57cc
title: GenAiPlannerFunctionDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-genaiplannerfunctiondef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-genaiplannerfunctiondef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4322564c9262ac68e3e38cea0dd3828505c27682dc813b9dee96c1a5584ba0e5
products:
  - Salesforce Platform
---

# GenAiPlannerFunctionDef

Represents a function definition for a generative AI planner. Links a planner to a plugin, also known as a subagent.

## Version

Introduced in API version 59.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### ManageableState

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package.
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

### PlannerId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the parent GenAiPlannerDefinition record that owns this function definition.
- **Relationship name:** Planner
- **Relationship type:** masterdetail
- **Refers to:** [GenAiPlannerDefinition](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-genaiplannerdefinition.html)

### Plugin

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The generative AI plugin definition associated with this function definition.

