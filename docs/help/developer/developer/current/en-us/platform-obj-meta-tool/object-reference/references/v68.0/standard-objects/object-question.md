---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 937df80e9515a44279b59a906bcdca069b69c2d541fefbbf8143634cda5c9706
title: Question
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-question.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-question.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 930ef08d3c834e0be47b4753a0b7cf42385f8db15842e05c5cec2de0506cd150
products:
  - Salesforce Platform
---
# Question

Represents a question in a zone that users can view and reply to.

## Version

Introduced in API version 17.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is only available if the Answers permission and AnswersEnabled preference or PortalFeed permission and PortalFeedEnabled preference are enabled in your org.

## Fields

### BestReplyId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the reply that has been identified as the best answer to the question. Use the user interface to identify the best answer for a question.
- **Relationship name:** BestReply
- **Relationship type:** relationship
- **Refers to:** [Reply](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-reply.html)

### BestReplySelectedById

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 23.0
- **Description:** The ID of the user who selected the best answer to the question. In API version 24.0 through version 29.0, you must update this field using the UI. In API version 30.0 and later, you can update this field using the API.
- **Relationship name:** BestReplySelectedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Body

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of the question.

### CertifiedReplyId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 25.0
- **Relationship name:** CertifiedReply
- **Relationship type:** relationship
- **Refers to:** [Reply](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-reply.html)

### CommunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The zone ID associated with the question. After you create a question, you can’t change the zone ID associated with that question.
- **Relationship name:** Community
- **Relationship type:** masterdetail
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

### HasSingleFieldForContent

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 25.0
- **Description:** Indicates whether the content of a Chatter Answers question is:

- Included in only one field: `Title` if the content is unformatted and less than 255 characters; or `Body` if the content is formatted or more than 255 characters (`true`)
- Included in two fields: `Title` and `Body` (`false`)

This field also determines if content displays in one or two fields in Chatter Answers question feeds.
- **Default value:** false

### LastReplyDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time the last reply (child Reply object) was posted.

### LastReplyId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Read only. The ID of the last reply (child Reply object) posted to the question.
- **Relationship name:** LastReply
- **Relationship type:** relationship
- **Refers to:** [Reply](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-reply.html)

### MostReportAbusesOnReply

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0
- **Description:** The most number of user-reported abuses on a Reply associated with the question.

### NumReplies

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of replies (child Reply object) that users have submitted for the question.

### NumReportAbuses

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0
- **Description:** Represents the number of user-reported abuses on the question.

### NumSubscriptions

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 23.0
- **Description:** Represents the number of users following the question.

### Origin

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 23.0
- **Description:** The source of the question, such as `Chatter Answers`.

### Priority

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 23.0

### Title

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The descriptive title of the question.

### UpVotes

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 22.0
- **Description:** The total number of up votes for the question.

### VoteScore

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 23.0
- **Description:** The internal score of the question, used to sort questions and articles on the Popular tab in the application user interface. The internal algorithm that determines the score gives older votes less weight than newer votes, simulating exponential decay. The score itself doesn’t display in the application user interface.

  **note:** Unlike other fields of type double, you can't use a SOQL aggregate function with this field.

## Usage

Use this object to track questions in a zone.

