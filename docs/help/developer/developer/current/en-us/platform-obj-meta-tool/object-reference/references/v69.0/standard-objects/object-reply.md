---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f861230a4290f1e422deefb182f671c9e6c023e15eaed1a7a07af98a9ab7047f
title: Reply
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-reply.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-reply.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed4a37844925fbf64465f08fc850f7ca651173d4aef66b590ab3ca7d34229417
products:
  - Salesforce Platform
---
# Reply

Represents a reply that a user has submitted to a question in an answers zone.

## Version

Introduced in API version 17.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Body

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** Body of this reply.

### CommunityId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 27.0
- **Description:** The zone ID associated with the question and its reply.
- **Relationship name:** Community
- **Relationship type:** relationship
- **Refers to:** Community

### CreatorFullPhotoUrl

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 26.0
- **Description:** URL of the user’s profile photo from the feed. Chatter Answers must be enabled to view this field.

### CreatorName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 26.0
- **Description:** Name of the user who posted the question or reply. Only the first name of internal users (agents) appears to portal users in the feed. Chatter Answers must be enabled to view this field.

### CreatorSmallPhotoUrl

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 26.0
- **Description:** URL of the user’s thumbnail photo from the feed. Chatter Answers must be enabled to view this field.

### DownVotes

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total number of down votes for a reply.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** When creating a Reply, the `Name` field is automatically populated with a truncated, plain text version of the Reply `Body` field.

### NumReportAbuses

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0
- **Description:** Represents the number of reported abuses on the reply by users.

### QuestionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the Question to which this reply was made.
- **Relationship name:** Question
- **Relationship type:** masterdetail
- **Refers to:** [Question](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-question.html)

### UpVotes

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total number of up votes for a reply.

### VoteTotal

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The total number of all votes for a reply, including up and down votes.

## Usage

Use this object to track replies to a Question.

