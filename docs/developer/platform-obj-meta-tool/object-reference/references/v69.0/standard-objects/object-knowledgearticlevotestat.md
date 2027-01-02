---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd7875be7bb3ac09ace69cd4a1c4c9699911d6509bc3fe51fc592741b1ca04b2
title: KnowledgeArticleVoteStat
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-knowledgearticlevotestat.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledgearticlevotestat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8c48c5e1eefde257d691eca86f0ea98ea935054ae22f811fba6d96d25a1d289
products:
  - Salesforce Platform
---
# KnowledgeArticleVoteStat

Provides the weighted rating for the specified article on a scale of 1 to 5 across all article types. 

Knowledge__VoteStat is derived from this object.

## Version

This object is read-only and available in API version 20.0 and later.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Knowledge must be enabled in your org. Users must have access to the published version of an article to retrieve its votes. For more information on published article version, see the `PublishStatus` field in KnowledgeArticleVersion

## Fields

### Channel

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The channel where the article is rated.
- **Possible values:**
  - **AllChannels** — for article views across all channels.
  - **App** — for the internal Salesforce Knowledge application.
  - **Pkb** — for article views in public knowledge base.
  - **Csp** — for Customer Portal.
  - **Prm** — for article view in partner portal.

### NormalizedScore

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Article's weighted score on a scale of 1 to 5. A higher score means more votes. Articles without recent votes trend towards an average rating of three stars.

### ParentId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The rated article. This corresponds to a KnowledgeArticle record.

## Usage

Use this object to query or retrieve the rating for an article.

Alternatively, client applications can use the article type `API Name` followed by `__VoteStat` to query or retrieve the rating for an article for a specific article type.

## SOQL Samples

See KnowledgeArticleViewStat.

