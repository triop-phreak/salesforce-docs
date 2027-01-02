---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72c1a2bee817a6a7c220ed9597256d291482a23fc0a3adfe9a5e58c72a5f8dc4
title: ReputationPointsRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-reputationpointsrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-reputationpointsrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff0c4eb9661372627e9e57a66c4d0fb43d892083bc4e4eaf2c2eb461b90007f2
products:
  - Salesforce Platform
---
# ReputationPointsRule

Represents the reputation point rules for an Experience Cloud site. Each rule specifies an action that members can earn points from and the points associated with those actions in a particular site.

## Version

Introduced in API version 32.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available only if digital experiences is enabled in your org. Only users with permissions to create or manage an Experience Cloud site can view the ReputationPointsRule records.

## Fields

### ParentId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the parent Experience Cloud site that the point rule applies to.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html), [Organization](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-organization.html)

### Points

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The reputation points associated with the member action this rule is for. The maximum value this field can contain is 999,999.

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The member action associated with this rule, limited to one of these actions:

- Write a post (`FeedItemWriteAPost`)
- Write a comment (`FeedItemWriteAComment`)
- Receive a comment (`FeedItemReceiveAComment`)
- Like something (`FeedItemLikeSomething`)
- Receive a like (`FeedItemReceiveALike`)
- Share a post (`FeedItemShareAPost`)
- Someone shares your post (`FeedItemSomeoneSharesYourPost`)
- Mention someone (`FeedItemMentionSomeone`)
- Receive a mention (`FeedItemReceiveAMention`)
- Ask a question (`FeedItemPostQuestion`)
- Answer a question (`FeedItemAnswerAQuestion`)
- Receive an answer (`FeedItemReceiveAnAnswer`)
- Mark an answer as best (`FeedItemMarkAnswerAsBest`)
- Someone marks your answer as best (`FeedItemYourAnswerMarkedBest`)
- Endorse someone for knowledge on a topic (`EndorseSomeoneForKnowledgeOnATopic`)
- Someone endorses you for knowledge on a topic (`EndorsedForKnowledgeOnATopic`)
- Upload a profile picture (`ProfilePhotoUpload`) This action is available in API version 45.0 and later.

