---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb25dc0017e2688373e29be6cf1f0e2e7b2dd20ad052e3aca4ba640e5f6afd3c
title: LiveChatTranscriptSkill
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-livechattranscriptskill.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechattranscriptskill.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb09459d7f3ffef7efb8ce11cb828fdc2eb7032c1327b60c7b6ea68501ec9bea
products:
  - Salesforce Platform
---
# LiveChatTranscriptSkill

Represents a join between LiveChatTranscript and Skill.

## Version

Introduced in API version 25.0.

## Supported Calls

`create()`, `delete()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the transcript.

### SkillId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The record ID of the skill.
- **Relationship name:** Skill
- **Relationship type:** relationship
- **Refers to:** [Skill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skill.html)

### TranscriptId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The record ID of the transcript.
- **Relationship name:** Transcript
- **Relationship type:** masterdetail
- **Refers to:** [LiveChatTranscript](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechattranscript.html)

## Usage

Use this object to assign a specific skill to a specific transcript for multi-skill routing.

