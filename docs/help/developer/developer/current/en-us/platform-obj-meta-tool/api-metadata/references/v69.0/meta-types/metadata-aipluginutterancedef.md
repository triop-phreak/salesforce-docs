---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f580f50e74a7dd4b24712b5257146945dcbb7517ad33a888c1a7897e283440fa
title: AiPluginUtteranceDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-aipluginutterancedef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-aipluginutterancedef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 341498f3b2d766a127773c9dfd5c59d9feb06e4410dbbe529c1fc854bcc5215e
products:
  - Salesforce Platform
---

# AiPluginUtteranceDef

Represents an utterance that can be used to pick a topic during runtime.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AiPluginUtteranceDef components are part of other components, such as GenAiPlugin, and aren't used separately.

## Version

Introduced in API version 63.0.

## Special Access Rules

AiPluginUtteranceDef is available only if Agents is enabled in your org.

## Fields

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Represents the API name of the utterance. Can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### language

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The language of the utterance.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The master label for the utterance.

### utterance

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The utterance.

## Declarative Metadata Sample Definition

See [GenAiPlugin](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-genaiplugin.md).

