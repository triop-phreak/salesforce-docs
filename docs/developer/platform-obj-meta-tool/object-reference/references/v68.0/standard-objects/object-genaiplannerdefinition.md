---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c8f072d2410e0770556695cdfecb035567d3dbbebd5fcf28730b375607e91a0
title: GenAiPlannerDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-genaiplannerdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-genaiplannerdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02417dc3fc323bbc9c9f24d7ec4a1a9ca595fd0542ee3f39d3f5dd7e98c8127b
products:
  - Salesforce Platform
---

# GenAiPlannerDefinition

Represents an agent planner service that uses a large language model (LLM) and a reasoning strategy to decompose a given task into smaller subtasks, identify the most suitable actions for each subtask, and invoke them.

## Version

Introduced in API version 59.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, Agents must be enabled in your org.

## Fields

### Capabilities

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A set of tags associated with the agent planner service definition.

### Description

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** A description explaining the general purpose and domain of the agent planner service definition.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name for this object.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the GenAiPlannerDefinition. The value for this field is the language value of the org.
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

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The master label of the agent planner service definition.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace of the GenAiPlannerDefinition.

### PlannerType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** A particular approach to problem solving that is given as prompt instructions to a large language model (LLM).
- **Possible values:**
  - **AiCopilot__SequentialPlannerIntentClassifier** — Sequential Intent Classifier — Uses an intent classifier prompt and a sequential planner prompt. With each text input, the planner asks the LLM to generate a step-by-step plan to finish the goal. It plans first, then executes.
  - **AiCopilot__ReAct** — ReAct — Uses a reactive planning strategy to solve problems with the LLM. This strategy consists of prompting the LLM to generate the next step in response to an event and the current context. It differs from a sequential planner in that it doesn’t plan more than one step ahead of time.
  - **AiCopilot__AgileAppDev** — AiCopilot__AgileAppDev
  - **Atlas__ConcurrentMultiAgentOrchestration** — Concurrent Multi-Agent Orchestration
  - **SentOS__SearchAgent** — SentOS__SearchAgent
  - **Atlas__VoiceAgent** — Atlas__VoiceAgent
  - **BYOP__waiiplanner** — BYOP__waiiplanner

