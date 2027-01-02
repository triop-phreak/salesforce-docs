---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c5653814ac7cd0b47c2d20ff9224f88addd7dbd225817de394c63931afc21af
title: GenAiPluginDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-genaiplugindefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-genaiplugindefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89b09cf8d9f9efef8610c8403cc14f53d225deeab99b21ac38e968390bcb616e
products:
  - Salesforce Platform
---

# GenAiPluginDefinition

Represents an agent topic, which is a category of actions related to a particular job to be done by AI agents.

## Version

Introduced in API version 59.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, Agents must be enabled in your org.

## Fields

### CanEscalate

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 62.0
- **Description:** Indicates whether this topic is eligible for escalation to a rep.

The default value is `false`.
- **Default value:** false

### Description

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** The description of the topic.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Represents the API name of the topic. Can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### IsLocal

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 62.0
- **Description:** This field is a calculated field and is set to `true` if this topic is an edited version of a standard topic.

The default value is `false`.
- **Default value:** false

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the topic.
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
- **Description:** The unique name for this topic within an agent.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The master label for the topic.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of these values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The ID of the object that owns the topic.

This field is a polymorphic relationship field.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [GenAiPlannerFunctionDef](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-genaiplannerfunctiondef.html), [GenAiPlannerDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-genaiplannerdefinition.html)

### PlannerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The agent planner service for this topic.

This field is a relationship field.
- **Relationship name:** Planner
- **Relationship type:** relationship
- **Refers to:** [GenAiPlannerDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-genaiplannerdefinition.html)

### PluginType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 60.0
- **Description:** Possible values are: APICustomTopic Topic
- **Possible values:**
  - **Topic** — topic (default)
  - **APICustomTopic** — apiCustomTopic
- **Default value:** Topic

### Scope

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 60.0
- **Description:** A specific job description for a topic.

### Source

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 65.0
- **Description:** The optional source standard or custom topic from which this topic's configuration, including description, instructions, and utterances, is copied. If there's no value, the topic is used only within this agent version.

