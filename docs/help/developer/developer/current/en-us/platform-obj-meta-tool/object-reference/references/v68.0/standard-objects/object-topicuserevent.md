---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 206c0da7aba6ede25287708e56a0c9aa2e98854ea073bcacf0cdf0190ab12d37
title: TopicUserEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-topicuserevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-topicuserevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d264e106fc0f84963dd335c083f6eaffa0777c6ec1ea984465a8ed0085da2886
products:
  - Salesforce Platform
---
# TopicUserEvent

Represents an action (such as comment, post, like, or share) made by a user on a topic.

## Version

Introduced in API version 28.0.

## Supported Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Only users with the Modify All Data permission can view and delete these data.

## Fields

### ActionEnum

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The action taken by a user on a topic. The possible values are:

- LIKE
- COMMENT
- POST
- ASSIGN
- SHARE
- FAVORITE
- UNFAVORITE
- AT_MENTION
- BANG_MENTION
- COMMENT_LIKE
- USER_ENDORSEMENT
- SKILL_PEER_ENDORSEMENT
- SKILL_SELF_ENDORSEMENT
- BEST_ANSWER
- **Possible values:**
  - **LIKE** — LIKE
  - **COMMENT** — COMMENT
  - **POST** — POST
  - **ASSIGN** — ASSIGN
  - **SHARE** — SHARE
  - **FAVORITE** — FAVORITE
  - **UNFAVORITE** — UNFAVORITE
  - **AT_MENTION** — AT_MENTION
  - **BANG_MENTION** — BANG_MENTION
  - **COMMENT_LIKE** — COMMENT_LIKE
  - **USER_ENDORSEMENT** — USER_ENDORSEMENT
  - **SKILL_PEER_ENDORSEMENT** — SKILL_PEER_ENDORSEMENT
  - **SKILL_SELF_ENDORSEMENT** — SKILL_SELF_ENDORSEMENT
  - **BEST_ANSWER** — BEST_ANSWER

### NetworkId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the Experience Cloud site where the action was performed.
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### TopicId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Identifier of the topic.
- **Relationship name:** Topic
- **Relationship type:** relationship
- **Refers to:** [Topic](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-topic.html)

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Unique Salesforce user ID.
- **Relationship name:** User
- **Relationship type:** polymorphic
- **Refers to:** [SelfServiceUser](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-selfserviceuser.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

Use the TopicUserEvent object to delete topic-related activities by Experience Cloud site users who would like all their topic-related activities to be removed from a site.

