---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73ede76fea05ad755b26560a73aa0f800e3659d078c25e2aa2dc3f58ffd1ff8e
title: SalesMethodologyDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-salesmethodologydef.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesmethodologydef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c13275f0108b25e61dff29b6c2ea8486e1722457122b87e1e95562372769ec24
products:
  - Salesforce Platform
---
# SalesMethodologyDef

Represents the template of criteria for a sales methodology.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 66.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- To access this object turn on the `userHasSalesMethodologyEnabled`, `OrgPreferences`, `SalesMethodologyPref`, and `PipelineInspectorUser` permissions. To read records, users must have the `userHasSalesMethodologyEnabled` permission. To create, edit, or delete records, users must have the `CustomizeApplication` user permission.

## Fields

### Category

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. Methodology categorization allows each object to add one methodology per record type and category. For example, an Opportunity with the Big Deal record type can have one Sales methodology and another Scorecard methodology.
- **Possible values:**
  - **Sales** — Sales
  - **Scorecard** — Scorecard

### CustomPromptTemplateId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** CustomPromptTemplate
- **Relationship type:** relationship
- **Refers to:** GenAiPromptTemplate

### Description

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Details about the sales methodology and its purpose.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the sales methodology. The name:

- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can't include spaces
- can't end with an underscore
- can't contain 2 consecutive underscores

In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Required. Indicates if the sales methodology is active (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The combined language and locale ISO code, which controls the language of the sales methodology.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label for the sales methodology. This display value is the internal label that doesn't get translated.

### ObjectType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** For internal use only. Required. The type of object for which the sales methodology works.
- **Possible values:**
  - **Opportunity** — Opportunity
  - **Voice** — Voice

### StandardPromptTemplate

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The standard prompt that can generate the criteria for the sales methodology when Agentforce is enabled.

