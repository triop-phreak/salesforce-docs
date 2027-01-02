---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 437f98fc662ed1dd4ab6382d260cb02f5b92bf59d6ab32555d560ea957c2666d
title: ChatterActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-chatteractivity.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-chatteractivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4435a5b78063f8de3f2d35ba1bc1aed39abb383f2e917c695660a15dae96c31
products:
  - Salesforce Platform
---
# ChatterActivity

ChatterActivity represents the number of posts and comments made by a user and the number of comments and likes on posts and comments received by the same user.

## Version

Introduced in API version 23.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### CommentCount

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The number of FeedComments made by the ParentId.

### CommentReceivedCount

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The number of FeedComments received by the ParentId.

### InfluenceRawRank

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 26.0
- **Description:** Number indicating the ParentId’s Chatter influence rank, which is calculated based on the ParentId’s ChatterActivity statistics, relative to the other users in the organization.

### LikeReceivedCount

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The number of FeedLikes received by the ParentId.

### NetworkId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 26.0
- **Description:** ID of the Experience Cloud site to which the ChatterActivity belongs. This field is available only if digital experiences is enabled in your org.
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### ParentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the object type to which the ChatterActivity is related. In API version ${apiVersion}, the `ParentId` must be a `UserId` or SelfServiceUser ID.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [SelfServiceUser](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-selfserviceuser.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### PostCount

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The number of FeedItems made by the ParentId.

## Usage

- Use this object to reference the Chatter activity statistics, which include the number of posts and comments made by a user and the number of comments and likes on posts and comments received by the same user.
- You can directly query for ChatterActivity.
  ```
  SELECT Id, PostCount, LikeReceivedCount 
  FROM ChatterActivity 
  WHERE ParentId = UserId
  ```
  > **Note:** To query ChatterActivity, you must provide the `ParentId`. In API version ${apiVersion}, the `ParentId` must be a `UserId` or SelfServiceUser ID.
- A ChatterActivity record is created for users the first time they post or comment. Users who have never posted or commented don’t have ChatterActivity records. If users make only one post and then delete it, they do have ChatterActivity records. In both cases, the user interface displays zeros for their Chatter activity.
- Use the `InfluenceRawRank` field to reference a user’s Chatter influence rank. This field is available in API version 26.0 and later.

