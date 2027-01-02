---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b409d2af91adb10fabde61a28fc1041c88bf24826c22e90cd167a0539c105960
title: AiSkillVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-aiskillversion.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiskillversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05a20013edf171c131b84594929cfbddf7b71488e6ec6f12aad2988b88986b90
products:
  - Salesforce Platform
---

# AiSkillVersion

Represents a version of an AI skill. A skill can have multiple versions, and one version is active at a time.

## Version

Introduced in API version 67.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### AiSkillId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the AI skill that this version belongs to.

This is a relationship field.
- **Relationship name:** AiSkill
- **Relationship type:** masterdetail
- **Refers to:** AiSkill

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp indicating when the current user last viewed a record related to this AI skill version.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp indicating when the current user last viewed this AI skill version.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the AI skill version.

### PrimaryAgent

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API name of the primary agent that the skill version is associated with.

### PrimaryAgentDefinitionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the primary agent that the skill version is associated with.

This is a relationship field.
- **Relationship name:** PrimaryAgentDefinition
- **Relationship type:** relationship
- **Refers to:** [BotDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botdefinition.html)

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The publication status of the skill version.
- **Possible values:**
  - **Published** — Published
  - **Draft** — Draft

### VersionDescription

- **Type:** textarea
- **Properties:** Nillable
- **Description:** A description of this version of the skill.

### VersionKeyword

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A keyword that identifies this version of the skill.

### VersionNumber

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The version number of this skill version.

## Usage

Use the AiSkillVersion object to query the versions of an [AiSkill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiskill.md). This object is read only in the API: you can't create, update, or delete AiSkillVersion records.

