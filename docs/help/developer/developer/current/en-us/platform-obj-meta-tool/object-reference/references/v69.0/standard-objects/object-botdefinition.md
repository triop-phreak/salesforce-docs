---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fe3e1e35aa95285da538459bd5059ee04ff3897963245a0c3204897b93ef87d
title: BotDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-botdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e773e09618bf70bf102c2621c2ea2bebd4c630ff2563124a92eb26d7e3c19a0
products:
  - Salesforce Platform
---

# BotDefinition

Represents a top level object for Einstein Bots or Agentforce Agents.

## Version

Introduced in API version 49.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- To access this object, Agents must be enabled in your org.

## Fields

### AgentTemplate

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 63.0
- **Description:** If this BotDefinition represents an agent, this field represents the name of the agent template or legacy agent template used to create it.

### AgentType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0
- **Description:** The agent type. For example, Agentforce Service Agent (ASA) or Agentforce Employee Agent (AEA).

### BotSource

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 64.0

### BotUserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The user ID associated with the bot definition.
- **Relationship name:** BotUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Description

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 63.0
- **Description:** A description for the bot or agent.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The unique name for this object.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The master label of the bot.

### Type

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 60.0
- **Description:** This field represents the configuration type of the bot. The default value is `Bot`.
- **Possible values:**
  - **Bot** — Bot — Default Einstein Bot configuration.
  - **ExternalCopilot** — ExternalCopilot — An external-facing agent. For example, Agenforce Service Agent.
  - **InternalCopilot** — InternalCopilot — An internal-facing agent. For example, Agentforce (Default).

