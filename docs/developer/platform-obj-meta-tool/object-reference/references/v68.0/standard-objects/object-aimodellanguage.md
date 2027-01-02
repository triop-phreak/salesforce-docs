---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1b1bfae1af1d90100699dd23f3288c912310c5959d11f915fa5b3579034a9c2
title: AiModelLanguage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-aimodellanguage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aimodellanguage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1c393094a5badac42f50932c691664320f7e9a312bf0681c5dfe916ed56fa78
products:
  - Salesforce Platform
---
# AiModelLanguage

An object that stores language related information that is generated for each AI model.

## Version

Introduced in API version 55.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- For Einstein Reply Recommendations:

- Requires the Einstein Reply Recommendations org permissions, Einstein Reply Recommendations org pref, and Admin user or user with Einstein Reply Manager permissions.

## Fields

### ApplicationType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Type of application using the AI model.
- **Possible values:**
  - **ARTICLE_RECOMMENDATION** — ARTICLE_RECOMMENDATION
  - **EAR_FOR_CONVERSATION** — EAR_FOR_CONVERSATION
  - **EAR_FOR_VOICE** — EAR_FOR_VOICE
  - **FAQ** — FAQ
  - **REPLY_RECOMMENDATION** — REPLY_RECOMMENDATION
  - **USE_CASE_EXPLORER** — USE_CASE_EXPLORER
  - **UTTERANCE_RECOMMENDATION** — UTTERANCE_RECOMMENDATION

### ExternalAiModelId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the AI model used to generate predictions.

This field is a relationship field.
- **Relationship name:** ExternalAiModel
- **Relationship type:** relationship
- **Refers to:** ExternalAIModel

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Languages supported by this AI model.
- **Possible values:**
  - **Arabic** — Arabic
  - **Chinese-simplified** — Chinese-simplified
  - **Chinese-traditional** — Chinese-traditional
  - **Dutch** — Dutch
  - **English** — English
  - **French** — French
  - **German** — German
  - **Italian** — Italian
  - **Japanese** — Japanese
  - **Korean** — Korean
  - **Polish** — Polish
  - **Portuguese** — Portuguese
  - **Russian** — Russian
  - **Spanish** — Spanish
  - **Thai** — Thai
  - **Turkish** — Turkish

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** AI model name.

### ServingStatus

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort, Update
- **Description:** Determines if the language is enabled or disabled for this AI model.

### TranscriptCount

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** Transcript count detected for each language.

