---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fb866d36e06ad3ec1399399443925faab5b8cad6ccce7c173b46801784627cc
title: SocialPost
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-socialpost.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-socialpost.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebb6651280bf31d4041a3754211580d830eed5e7180cf293134c258cc1df9ac5
products:
  - Salesforce Platform
---
# SocialPost

Represents a snapshot of a post on a social network such as a Facebook or Twitter.

## Version

Introduced in API version 23.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AnalyzerScore

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 34.0
- **Description:** Score set on the social post in Social Studio.

### AssignedTo

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 28.0
- **Description:** User in Social Studio that the social post is assigned to.

### AttachmentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 31.0
- **Description:** Type of the first attachment on the social post. Values are:
- **Possible values:**
  - **APPLICATION** — APPLICATION
  - **AUDIO** — AUDIO
  - **IMAGE** — IMAGE
  - **LINK** — LINK
  - **TEXT** — TEXT
  - **UNKNOWN** — UNKNOWN
  - **VIDEO** — VIDEO

### AttachmentUrl

- **Type:** url
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 31.0
- **Description:** URL for the first attachment on the social post.

### Classification

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Classification for the social post, such as inquiry or customer case.

### CommentCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Number of comments on the social post.

### Content

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Body of the social post.

### DeletedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 31.0
- **Description:** If the social post is deleted, ID of the person who deleted the social post.

This is a relationship field.
- **Relationship name:** DeletedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### EngagementLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Engagement level of the social post, such as reviewed or resolved.

### ExternalPostId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the social post in its social network.

### Handle

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 26.0
- **Description:** Handle of the person who posted the social post.

### HarvestDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Date and time when Social Studio collected the social post.

### Headline

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Headline of the social post.

### HiddenById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 41.0
- **Description:** If the social post is hidden, ID of the person who hid it.

This is a relationship field.
- **Relationship name:** HiddenBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### InboundLinkCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Number of links on the inbound social post.

### IsOutbound

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 28.0
- **Description:** Specifies whether the social post is outbound or not.
- **Default value:** false

### KeywordGroupName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Radian6 field that is no longer used.

### Language

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 34.0
- **Description:** Language of the social post.

### LikedBy

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 33.0
- **Description:** ID of the managed social account in the social network that liked the social post.

### LikesAndVotes

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Radian6 number of likes and votes on the social post.

### MediaProvider

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Social network of the social post.

### MediaType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Type of social network of the social post.

### MessageType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Type of message. Values are:
- **Possible values:**
  - **Comment** — Comment — Facebook comment
  - **Direct** — Direct — Twitter direct message
  - **Post** — Post — Facebook post
  - **Private** — Private — Facebook private message
  - **Reply** — Reply — Twitter or Facebook reply
  - **Retweet** — Retweet — Twitter retweet
  - **Tweet** — Tweet — Twitter tweet

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the social post.

### Notes

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 42.0
- **Description:** Notes added by Social Hub actions for the social post.

### OutboundSocialAccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 29.0
- **Description:** ID of the social account used for outbound social posts.

This is a relationship field.
- **Relationship name:** OutboundSocialAccount
- **Relationship type:** relationship
- **Refers to:** [ExternalSocialAccount](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externalsocialaccount.html)

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the parent record of the social post, for example, the ID of a case.

This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), [Question](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-question.html), [Reply](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-reply.html)

### PersonaId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the social persona who made the post.

This is a relationship field.
- **Relationship name:** Persona
- **Relationship type:** relationship
- **Refers to:** [SocialPersona](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-socialpersona.html)

### PostPriority

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Priority of the social post set in Social Studio.

### PostTags

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 28.0
- **Description:** Comma-separated list of tags on the social post.

### PostUrl

- **Type:** url
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** URL for the social post.

### Posted

- **Type:** datetime
- **Properties:** Create, Defaulted on create, Filter, Sort, Update
- **Description:** Date and time when the social post was made.

### Provider

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 26.0
- **Description:** Social network of the social post.

### R6PostId

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** Unique ID of the post in Social Studio.

### R6SourceId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the author in Social Studio.

### R6TopicId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID for either the topic profile or the managed account in Social Studio.

### Recipient

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the recipient of the social post in Social Studio.

### RecipientType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Type of the recipient of the social post, such as a person.

### ReplyToId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Dynamically generated from replyToExternalPostId in Social Studio.

This is a relationship field.
- **Relationship name:** ReplyTo
- **Relationship type:** relationship
- **Refers to:** [SocialPost](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-socialpost.html)

### ResponseContextExternalId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 32.0
- **Description:** External ID, such as a conversation ID, author ID, or post ID, for the item you’re responding to.

### ReviewScale

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 39.0
- **Description:** Review scale for the social post.

### ReviewScore

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 39.0
- **Description:** Review score for the social post.

### ReviewedStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 31.0
- **Description:** Status of the social post review.

### Sentiment

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Sentiment of the social post. Values are:
- **Possible values:**
  - **Negative** — Negative
  - **Neutral** — Neutral
  - **Positive** — Positive
  - **SomewhatNegative** — SomewhatNegative
  - **SomewhatPositive** — SomewhatPositive

### Shares

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Number of times the social post has been shared.

### SourceTags

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 28.0
- **Description:** Comma-separated list of author type tags.

### SpamRating

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Spam rating of the social post. Values are:
- **Possible values:**
  - **NotSpam** — NotSpam
  - **Spam** — Spam

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Status of the social post. Values are:
- **Possible values:**
  - **DELETED** — DELETED
  - **FAILED** — FAILED
  - **HIDDEN** — HIDDEN
  - **PENDING** — PENDING
  - **PENDING_APPROVAL** — PENDING_APPROVAL
  - **RECALL_APPROVAL** — RECALL_APPROVAL
  - **REJECTED_APPROVAL** — REJECTED_APPROVAL
  - **REPLIED** — REPLIED
  - **SENT** — SENT
  - **UNKNOWN** — UNKNOWN

### StatusMessage

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Status message for the social post.

### ThreadSize

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Radian6 field. No longer used.

### TopicProfileName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Name of the topic profile for the social post in Social Studio.

### TopicType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Type of topic. Values are:
- **Possible values:**
  - **Keyword** — Keyword
  - **Managed** — Managed

### TruncatedContent

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 38.0
- **Description:** Truncated content of the social post.

### UniqueCommentors

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Number of unique people who commented on the social post.

### ViewCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Number of times the social post was viewed.

### WhoId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Polymorphic ID of a person such as a lead or a contact.

This is a polymorphic relationship field.
- **Relationship name:** Who
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

## Usage

The fields on a SocialPost object don’t provide real-time data. They provide a snapshot of information from the last time Salesforce collected the post from the social network. Many of the Radian6-related fields are no longer accurate or used.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SocialPostChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

- [SocialPostFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md): Introduced in API version 26.0.

- [SocialPostHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md): Introduced in API version 26.0.

- [SocialPostOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [SocialPostShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

