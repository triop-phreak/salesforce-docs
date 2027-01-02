---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c3b3358837357eab0fb307029ae96f6847f72f06bc4edc3c5d1c3e940fc1f2e
title: BotVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-botversion.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b5eef4a161df3dd7147ed9d96ea675a9ea0f8b21a3c01dbef66eea49806a9c6
products:
  - Salesforce Platform
---
# BotVersion

Represents a version of a bot or agent defined by a BotDefinition record.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### BotDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. This field relates a bot version to its parent BotDefinition record.

This field is a relationship field.
- **Relationship name:** BotDefinition
- **Relationship type:** relationship
- **Refers to:** [BotDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botdefinition.html)

### CopilotPrimaryLanguage

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The primary language that the bot or agent communicates in.

### CopilotSecondaryLanguages

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** A comma-separated list of additional languages that the bot or agent supports.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The unique name for this object.

### IntentThreshold

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 62.0

### Status

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** Required. Indicates whether the bot version is active or inactive. Only one version for a related BotDefinition can be active at once.

The default value is `Inactive`.
- **Possible values:**
  - **Active** — Active
  - **Inactive** — Inactive (default)
- **Default value:** Inactive

### ToneType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 60.0
- **Description:** Defines the tone of the bot.

The default value is `Casual`.
- **Possible values:**
  - **Casual** — Casual (default)
  - **Formal** — Formal
  - **Neutral** — Neutral
- **Default value:** Casual

### VersionNumber

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number for this version of the bot or agent.

