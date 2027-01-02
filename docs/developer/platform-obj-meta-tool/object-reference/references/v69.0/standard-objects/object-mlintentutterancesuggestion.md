---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a9d1095aaa3fa1525c497a4cd96a5ee847c420002f6649c4cc8d88e39e5f46f
title: MlIntentUtteranceSuggestion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-mlintentutterancesuggestion.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mlintentutterancesuggestion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1cc7b02da6ab059607834e34fe8ac66ec6b2253bb8db1f86bd9b2c8e03013b67
products:
  - Salesforce Platform
---

# MlIntentUtteranceSuggestion

Represents a customer input, used for training purposes in the feedback loop process of a conversation. Admins can add these inputs to the intent training model.

## Version

Introduced in API version 51.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### ConfigId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** Config
- **Relationship type:** relationship
- **Refers to:** [BotDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botdefinition.html)

### IntentSuggestion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The recommended intent.

### ReviewStatus

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Possible values are: Ignore, New
- **Possible values:**
  - **New** — New
  - **Ignore** — Ignore

### Utterance

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The text input from the end user.

### UtteranceCount

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** A count of the Utterance field.

