---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b27892db7bad531c0a61c6c139b439461f0248046a3f24f0a73e8eae6efde5c2
title: GenAiPluginInstructionDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-genaiplugininstructiondef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-genaiplugininstructiondef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 247d520fe78d53092c5e4c6216169f3fc5b9791bc9d392ae6ddc1802ed686f2c
products:
  - Salesforce Platform
---

# GenAiPluginInstructionDef

Represents a subagent instruction.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

GenAiPluginInstructionDef components are part of a GenAiPlugin component and aren't used separately.

## Version

Introduced in API version 62.0.

## Special Access Rules

GenAiPluginInstructionDef is available only if Agents is enabled in your org.

## Fields

### description

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Description of the subagent instruction.

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Represents the API name of the subagent instruction. Can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### language

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The language of the subagent instruction.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The master label for the subagent instruction.

### sortOrder

- **Type:** int
- **Required:** Yes
- **Description:** A numerical value used to determine the order the instructions will be executed in.

## Declarative Metadata Sample Definition

See [GenAiPlugin](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-genaiplugin.md).

