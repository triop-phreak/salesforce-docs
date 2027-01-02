---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f71bfed8e8af553865aeada43f6e6dcee33efc2ff93de29566cb80395a4506a7
title: QuestionSubscription
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-questionsubscription.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-questionsubscription.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 768f27ba8afda1865dabd044255a683a1c5dc67c96b749febaa30ea73a430784
products:
  - Salesforce Platform
---
# QuestionSubscription

Represents a subscription for a user following a Question.

## Version

Introduced in API version 23.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CommunityId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Required. ID of the zone associated with the Question the user is following. This field can’t be updated.
- **Relationship name:** Community
- **Relationship type:** relationship
- **Refers to:** Community

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the question subscription.

### QuestionCreatedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Required. Creation date of the Question which the user is following. This field can’t be updated.

### QuestionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the Question which the user is following. This field can’t be updated.
- **Relationship name:** Question
- **Relationship type:** masterdetail
- **Refers to:** [Question](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-question.html)

### SubscriberId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. ID of the User who is following the Question. This field can’t be updated.
- **Relationship name:** Subscriber
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

Things to consider when following a Question:

- A user can only follow questions that they have permission to view.
- Administrators and users with the “Modify All Data” permission can configure other users to follow questions that the other user has read access to.
- Administrators and users with the “Modify All Data” permission can configure users to stop following questions.

Queries on QuestionSubscription:

- Users with the “Read” permission on Question can see which questions other users are following.
- A query must include a LIMIT clause and the limit can’t exceed 1,000.
- A query using a `WHERE` clause can only filter by fields on Question.

