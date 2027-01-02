---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cea01da0c68a88158d97f27183ac35c8b77d2b9d6ce1c39dd7df1b9ea6079a2
title: KnowledgeArticle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-knowledgearticle.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledgearticle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f49a569791467db145d6eeccbb393dc748f3fc35b84c6596a041487cab91069
products:
  - Salesforce Platform
---

# KnowledgeArticle

Provides read-only access to an article and the ability to delete the primary article.

Unlike KnowledgeArticleVersion, the ID of a KnowledgeArticle record is identical irrespective of the article's version (status).

[Knowledge__ka](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledge__ka.md) is derived from this object.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 19.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Knowledge must be enabled in your org. A user must have the View Articles permission enabled. Salesforce Knowledge users, unlike customer and partner users, must also be granted the `Knowledge User` feature license.

## Fields

### ArchivedById

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user who archived the article.
- **Relationship name:** ArchivedById
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ArchivedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date when the article was archived.

### ArticleNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The unique number automatically assigned to the article when it's created. You can't change the format or value for this field.

### CaseAssociationCount

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The number of cases attached to the article.

### FirstPublishedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date when the article was first published.

### IsGeneratedByLlm

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** True if the first version of an article was created with an LLM. This object is available in API version 59.0 and later.
- **Default value:** false

### LastPublishedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date when the article was last published.

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the current user last viewed this record or list view. If this value is null, the user has not viewed this record or list view, though they might have accessed it (`LastReferencedDate`)

### MasterLanguage

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The article's original language. Only accessible if your knowledge base supports multiple languages.
- **Possible values:**
  - **en_US** — English
  - **fr** — French

### MigratedToFromArticle

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 45.0
- **Description:** The ID for the corresponding pre- or post-migration article. Contains values only in orgs that migrate from Knowledge in Salesforce Classic to Lightning Knowledge.

### TotalViewCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 39.0
- **Description:** Total number of views for this article.

## Usage

To expose the `migrated_to_from_id` column on KnowledgeArticle and KnowledgeArticleVersion to the sObject API: expose `MigratedToFromArticle` in KnowledgeArticle.

For SOQL:

- To filter by `MigratedToFromArticle`, remove any other filters.
- When filtering by `MigratedToFromArticle`, use the '=' or 'IN' operator.
- When filtering by `MigratedToFromArticle`, the value can't be null or empty.

