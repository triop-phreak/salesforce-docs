---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 757d3f45f6de5295cb863d2a9093612275076565e5ed0d22271ceba333da6e47
title: NetworkModeration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-networkmoderation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-networkmoderation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9e7ae07aa3ea4383c487d00d1e9fce28c98dda1ae9a0c2f6000ac2d7d0d3843
products:
  - Salesforce Platform
---
# NetworkModeration

Represents a flag on an item in a community.

## Version

Introduced in API version 30.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available only when your org has digital experiences enabled.

## Fields

### EntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the post, comment, or file that was flagged.
- **Relationship name:** Entity
- **Relationship type:** polymorphic
- **Refers to:** [ChatterMessage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-chattermessage.html), [ContentDocument](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdocument.html), [FeedComment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-feedcomment.html), [FeedItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-feeditem.html)

### ModerationType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 38.0
- **Description:** Determines the type of flag applied to an item. Values are:

- FlagAsInappropriate
- FlagAsSpam

### NetworkId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the community in which the item was flagged.
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### Note

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort
- **Introduced:** API version 38.0

### Visibility

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Determines visibility of a flagged item. Values are:

- SelfAndModerators—The user who flagged the item and any moderators can see the flagged item. This is the default value.
- ModeratorsOnly—Only moderators can see the flagged item. If ModeratorsOnly is selected, only moderators can set flags using the API.

## Usage

Use this object to view the items flagged for moderation within a community. Additionally, users with “Moderate Feeds” and “Modify All Data” can remove flags.

Flags on items are created either when a member manually flags an item in a community (if flagging is enabled for that community), or when a trigger automatically flags an item because the item met the trigger criteria.

