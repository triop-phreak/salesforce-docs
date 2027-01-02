---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcd8c6772316f4cbb4ebfded1a2732bf414b141f44c704d0348328a10d7d401d
title: KnwlgBlockArticleRefField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-knwlgblockarticlereffield.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knwlgblockarticlereffield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46693e2ce0326bef23fbe9ad3a25d54b0b50f2b6d20baac73c60eab3b79b8564
products:
  - Salesforce Platform
---
# KnwlgBlockArticleRefField

Represents the association between a specific Knowledge Block Version and its corresponding Knowledge Article Version.

## Version

Introduced in API version 66.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### KnowledgeArticleVersionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the Knowledge Article Version that references the Knowledge Block.
- **Relationship name:** KnowledgeArticleVersion
- **Relationship type:** relationship
- **Refers to:** [KnowledgeArticleVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledgearticleversion.html)

### KnowledgeBlockId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the Knowledge Block referenced in the Knowledge Article Version.
- **Relationship name:** KnowledgeBlock
- **Relationship type:** relationship
- **Refers to:** KnowledgeBlock

### KnowledgeBlockVersionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the Knowledge Block Version that corresponds to the article reference.
- **Relationship name:** KnowledgeBlockVersion
- **Relationship type:** masterdetail
- **Refers to:** KnowledgeBlockVersion

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Knowledge Block Article Reference Field record.

### ReferenceCount

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The number of times the Knowledge Block is referenced within a Rich Text Area field of a Knowledge Article Version.

### ReferencingFieldId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the Rich Text Area field in the Knowledge Article where the Knowledge Block is added.
- **Relationship name:** ReferencingField
- **Relationship type:** relationship
- **Refers to:** CustomFieldDefinition

## Usage

Use this object to query Knowledge Block Article Reference Fields in your org.

