---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 216f70d9adc56f497615a5b05f58be1081b4c40f0afc8f7a49423d34d340ebdd
title: ChatterAnswersActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-chatteranswersactivity.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-chatteranswersactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca60f83438ea643f7f6ad38b698fde4c6f851cb2a6f8e7981eb9ac674759718a
products:
  - Salesforce Platform
---

# ChatterAnswersActivity

Represents the reputation of a User in Chatter Answers zones.

## Version

Introduced in API version 25.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### BestAnswerReceivedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of best answers the User has received from other users.

### BestAnswerSelectedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of best answers the User has selected.

### CommunityId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 28.0
- **Relationship name:** Community
- **Relationship type:** relationship
- **Refers to:** Community

### QuestionSubscrCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of Question records the User has selected to follow.

### QuestionSubscrReceivedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of users following Question records posted by the User.

### QuestionUpVotesCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of up votes the User has marked on Question records posted by other users.

### QuestionUpVotesReceivedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of up votes the User has received from other users on the Question records he or she has posted.

### QuestionsCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of Question records posted by the User.

### RepliesCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of Reply records posted by the User.

### ReplyDownVotesCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of down votes the User has marked on Reply records posted by other users.

### ReplyDownVotesReceivedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of down votes the User has received from other users on the Reply records he or she has posted.

### ReplyUpVotesCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of up votes the User has marked on the Reply records posted by other users.

### ReplyUpVotesReceivedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of up votes the User has received from other users on the Reply records he or she has posted.

### ReportAbuseOnQuestionsCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of abuses that the User has reported on Question records posted by other users.

### ReportAbuseOnRepliesCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of abuses that the User has reported on Reply records posted by other users.

### ReportAbuseReceivedOnQnCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of abuses reported by other users on the Question records posted by the User.

### ReportAbuseReceivedOnReCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** the number of abuses reported by other users on the Reply records posted by the User.

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The User ID associated with this reputation.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

Use this object to view metrics on User activity in Chatter Answers. For example, you can use the ChatterAnswersActivity object to view the number of Question records a user is following in Chatter Answers zones.

