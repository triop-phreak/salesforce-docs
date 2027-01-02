---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 785de6447b3dfae884df5103dbfea87aa8bfaf364f3a2937c5f488320bd86590
title: SocialPersona
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-socialpersona.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-socialpersona.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bfc6f68e252f79a4e2cfa40534181d6ea4d3f8c18349b1f35d1634256d4bda6
products:
  - Salesforce Platform
---
# SocialPersona

Represents a snapshot of a contact's profile on a social network such as Facebook or Twitter.

## Version

Introduced in API version 22.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AreWeFollowing

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 23.0
- **Description:** Specifies whether a Salesforce social account is following the social persona or not.
- **Default value:** false

### AuthorLabels

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 41.0
- **Description:** Comma-separated list of author type tags.

### AvatarUrl

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 46.0
- **Description:** Retrieves the user's social network avatar. It's a read-only field and you can't specify or update its value.

### Bio

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 28.0
- **Description:** Biography of the social persona.

### ExternalId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the social persona on the social network.

### ExternalPictureURL

- **Type:** url
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 23.0
- **Description:** URL to the picture of the social persona on the social network.

### Followers

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Number of followers that the social persona has.

### Following

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Number of people that the social persona is following.

### InfluencerScore

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 41.0
- **Description:** Radian6 score describing the influence of the social persona. No longer used.

### IsBlacklisted

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 23.0
- **Description:** Specifies whether the social persona is blacklisted or not.
- **Default value:** false

### IsDefault

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Specifies whether the social persona supplies the default avatar image that’s displayed on the contact or account.
- **Default value:** false

### IsFollowingUs

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 23.0
- **Description:** Specifies whether the social persona is following a Salesforce social account or not.
- **Default value:** false

### IsVerified

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 41.0
- **Description:** Specifies whether the social persona is verified or not.
- **Default value:** false

### ListedCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Radian6 field. No longer used.

### MediaProvider

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Social network of the social persona.

### MediaType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 23.0
- **Description:** Social network type of the social persona.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the social persona.

### NumberOfFriends

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Number of friends that the social persona has.

### NumberOfTweets

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Number of tweets made by the social persona.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the contact parent record for the social persona.

This is a polymorphic relationship field.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [SocialPost](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-socialpost.html)

### ProfileType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Type of profile. Values are:
- **Possible values:**
  - **Person** — Person
  - **Page** — Page

### ProfileUrl

- **Type:** url
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 23.0
- **Description:** URL for the profile.

### Provider

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Social network, such as Facebook or Twitter, of the social persona.

### R6SourceId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** ID of the social persona in Social Studio.

### RealName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 23.0
- **Description:** Real name of the social persona.

### SourceApp

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 34.0
- **Description:** Salesforce product that created the social persona.

### TopicType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 23.0
- **Description:** Type of topic, such as keyword or managed.

## Usage

The fields on a SocialPersona object don’t provide real-time data. They provide a snapshot of information from the last time Salesforce collected a post from the social persona. Many of the Radian6-related fields are no longer accurate or used.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SocialPersonaHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md): Introduced in API version 26.0.

