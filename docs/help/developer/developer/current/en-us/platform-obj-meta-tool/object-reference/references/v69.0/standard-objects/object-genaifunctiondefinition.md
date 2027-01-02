---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8262a9e62d5bf273597e5460b9062bc933f107e41fdb04f2bff732d843fc633
title: GenAiFunctionDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-genaifunctiondefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-genaifunctiondefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7de9d1fef4576042a8d3d1fb98b15c54af05d1f2ae9199235a3b948b641987bc
products:
  - Salesforce Platform
---

# GenAiFunctionDefinition

Represents an agent action.

## Version

Introduced in API version 59.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, Agents must be enabled in your org.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** A description explaining the general purpose and domain of the action.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name for this object.

### InvocationTarget

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Target invocation used by invocation operations.

### InvocationTargetType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Invocable action types used by invocation operations.

### IsConfirmationRequired

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether confirmation is required for this action.

The default value is `false`.
- **Default value:** false

### IsLocal

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 62.0
- **Description:** This field is a calculated field and is set to `true` if this action is an edited version of a standard action.

The default value is `false`.
- **Default value:** false

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the GenAiFunctionDefinition. The value for this field is the language value of the org.
- **Possible values:**
  - **en_US** — English
  - **de** — German
  - **es** — Spanish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **sv** — Swedish
  - **ko** — Korean
  - **zh_TW** — Chinese (Traditional)
  - **zh_CN** — Chinese (Simplified)
  - **pt_BR** — Portuguese (Brazil)
  - **nl_NL** — Dutch
  - **da** — Danish
  - **th** — Thai
  - **fi** — Finnish
  - **ru** — Russian
  - **es_MX** — Spanish (Mexico)
  - **no** — Norwegian

### LocalDeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The unique name for this action within a topic.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The master label for the generative AI action.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace of the GenAiFunctionDefinition.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The ID of the object that owns the action.

This field is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [GenAiPlannerFunctionDef](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-genaiplannerfunctiondef.html)

### PlannerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The agent planner service for this action.

This field is a relationship field.
- **Relationship name:** Planner
- **Relationship type:** relationship
- **Refers to:** [GenAiPlannerDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-genaiplannerdefinition.html)

### PluginId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The agent topic for this agent action.

This field is a relationship field.
- **Relationship name:** Plugin
- **Relationship type:** relationship
- **Refers to:** [GenAiPluginDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-genaiplugindefinition.html)

### Source

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 65.0
- **Description:** The optional source standard or custom action from which this action's configuration, including description, input, and output, is copied. If there's no value, the action is used only within the parent topic.

