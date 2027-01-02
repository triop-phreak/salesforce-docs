---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c68338cf7ec23d679ddbef1720be3ff590992d3b81b46f8957975f829adca7b3
title: CaseArticle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-casearticle.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-casearticle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e73228459fd01d2fab5257b07a571e6a7a5bad0388aaabdc15779841306a3baa
products:
  - Salesforce Platform
---

# CaseArticle

Represents the association between a Case and a KnowledgeArticle.

## Version

Introduced in API version 20.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Access to this object is controlled by the parent Case and KnowledgeArticle. However, when querying, access is only controlled by the parent Case.
- Customer Portal users can't access this object.

## Fields

### ArticleLanguage

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 22.0
- **Description:** The language of the article associated with the case.

### ArticleVersionNumber

- **Type:** int
- **Properties:** Create, Group, Nillable
- **Introduced:** API version 24.0
- **Description:** The number assigned to a version of an article.

### CaseId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the Case associated with the KnowledgeArticle.
- **Relationship name:** Case
- **Relationship type:** relationship
- **Refers to:** [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html)

### IsSharedByEmail

- **Type:** boolean
- **Properties:** Defaulted on create, Group
- **Introduced:** API version 24.0
- **Description:** Indicates that the article has been shared with the customer through an email.
- **Default value:** false

### KnowledgeArticleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the KnowledgeArticle associated with the Case.
- **Relationship name:** KnowledgeArticle
- **Relationship type:** relationship
- **Refers to:** [KnowledgeArticle](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledgearticle.html)

### KnowledgeArticleVersionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 37.0
- **Relationship name:** KnowledgeArticleVersion
- **Relationship type:** relationship
- **Refers to:** [KnowledgeArticleVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledgearticleversion.html)

## Usage

This object represents the association of a knowledge article with a Case. An article is associated with a case when it’s relevant to a specific issue, when it helps an agent solve the case, or when the agent sends the article to a customer.

You can use this object to include case-article associations in Apex and Visualforce.

You can't update this object via the API. If you attempt to create a record that matches an existing record, the create request simply returns the existing record.

