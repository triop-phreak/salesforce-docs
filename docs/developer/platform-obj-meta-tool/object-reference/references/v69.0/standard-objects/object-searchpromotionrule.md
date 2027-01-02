---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01151a6603f599aeb875211ed075228b3f6c65694e7f90fc88f1c853af396458
title: SearchPromotionRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-searchpromotionrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-searchpromotionrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01a41a312fa1d231ede1ec509669e39153f080e95194745984d4f93c3c199a5d
products:
  - Salesforce Platform
---
# SearchPromotionRule

Represents a promoted search term, which is one or more keywords that you associate with a Salesforce Knowledge article. When a user’s search query includes these keywords, the associated article is returned first in search results.

## Version

Introduced in API version 31.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- A user must have the “Manage Promoted Search Terms” permission.

## Fields

### PromotedEntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the KnowledgeArticleVersion that the promoted search term is associated with. The article must be in published status.
- **Relationship name:** PromotedEntity
- **Relationship type:** relationship
- **Refers to:** [KnowledgeArticleVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledgearticleversion.html)

### Query

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The text of the promoted search term. Maximum length: 100 characters.

You can associate the same promoted search term with multiple articles. If the user’s search matches the promoted term, all associated articles are promoted in search results, ordered by relevancy. For best results, create promoted search terms selectively and limit the number of articles that are promoted per term.

## Usage

Use this object to optimize article search results in Salesforce Knowledge.

