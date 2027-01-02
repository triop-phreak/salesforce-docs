---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7fcc1f73eed8f2345f5f076ecf371ac76c3150053e3ae54e695353e541edd70
title: AiSkill
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-aiskill.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiskill.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4413abc96013d47162c77b719a644d5eeaf00a472d8303b3852dacdd593ea4ea
products:
  - Salesforce Platform
---

# AiSkill

Represents an AI skill, a reusable capability that an AI agent can use to complete a task. A skill can have multiple versions.

## Version

Introduced in API version 67.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### ActiveAiSkillVersionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the AI skill version that is currently active for this skill.

This is a relationship field.
- **Relationship name:** ActiveAiSkillVersion
- **Relationship type:** relationship
- **Refers to:** AiSkillVersion

### ActiveVersion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The text form of the ID of the active version of the skill. This field contains the same value as ActiveAiSkillVersionId.

### AiSkillDefinition

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the skill's metadata record, which is used for metadata deployment and packaging.

### ApiName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API name of the skill.

### Description

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The full description of the skill.

### IsInMyLibrary

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the skill is in the current user's skill library (true) or not (false).

### LastCreatedAiSkillVersionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the most recently created version of the skill.

This is a relationship field.
- **Relationship name:** LastCreatedAiSkillVersion
- **Relationship type:** relationship
- **Refers to:** AiSkillVersion

### LastCreatedVersion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The text form of the ID of the most recently created version of the skill. This field contains the same value as LastCreatedAiSkillVersionId.

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp indicating when the current user last viewed a record related to this AI skill.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp indicating when the current user last viewed this AI skill.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the AI skill.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix of the package that contains the skill.

### OwnerId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the user or group that owns the skill.

This is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### PrimaryAgent

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API name of the primary agent that the skill is associated with.

### PrimaryAgentDefinitionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the primary agent that the skill is associated with.

This is a relationship field.
- **Relationship name:** PrimaryAgentDefinition
- **Relationship type:** relationship
- **Refers to:** [BotDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botdefinition.html)

### PrimaryAgentLabel

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** The label of the primary agent that the skill is associated with.

### ShortDescription

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A brief description of the skill.

### ShouldAddToUserLibrary

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the skill is automatically added to a user's skill library when it’s shared with the user (true) or not (false).

### ShouldRunInBackground

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the skill runs in the background (true) or not (false).

### Source

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The origin of the skill.
- **Possible values:**
  - **OOTB** — OOTB
  - **Custom** — Custom
  - **ISV** — ISV

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status of the skill.
- **Possible values:**
  - **Active** — Active
  - **Inactive** — Inactive
  - **Retired** — Retired

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Reserved for future use.

### Visibility

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Controls who can see and use the skill. Possible values: Locked, API, Global, Private. Global makes the skill available to all users in the org, and only admins can set this value. Private is the default.
- **Possible values:**
  - **Locked** — Locked
  - **API** — API
  - **Global** — Global
  - **Private** — Private (default)

## Usage

Use the AiSkill object to query the AI skills that are available in your org. This object is read only in the API: you can't create, update, or delete AiSkill records.

Each skill has one or more versions, which are represented by the [AiSkillVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiskillversion.md) object. To see which users and groups a skill is shared with, query the AiSkillShare object. For more information about Share objects, see [Share Objects](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md).

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AiSkillShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

