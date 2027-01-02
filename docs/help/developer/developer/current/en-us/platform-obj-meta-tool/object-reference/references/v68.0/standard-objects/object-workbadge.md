---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db009712949a06368e9b65b4cd4718871bc69cb2b7a07f7fcaeedb13710ab1cc
title: WorkBadge
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-workbadge.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workbadge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfed8e9844fef5969c1b65aff002ace47873d6b8248f0a9c3b434786a9711a72
products:
  - Salesforce Platform
---

# WorkBadge

Represents information about who the badge was given to and which badge was given. A WorkBadge record is created for each recipient of a WorkBadgeDefinition.

## Version

Introduced in API version 28.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Additional Considerations and Related Objects

WorkBadge is a lookup to WorkThanks. Each WorkBadge record must derive a SourceId from WorkThanks. There can be multiple WorkBadge records tied to a single WorkThanks record.

## Fields

### DefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. Salesforce unique ID for the given WorkBadgeDefinition record given.

This is a relationship field.
- **Relationship name:** Definition
- **Relationship type:** relationship
- **Refers to:** [WorkBadgeDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workbadgedefinition.html)

### Description

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 32.0
- **Description:** The description of the WorkBadgeDefinition.

### GiverId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 32.0
- **Description:** The ID of the badge giver. Can’t be the same as `RecipientId`.

This is a relationship field.
- **Relationship name:** Giver
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ImageUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 32.0
- **Description:** The URL of the badge image.

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The time stamp that indicates when the current user last viewed a record that is related to this WorkBadge.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The time stamp that indicates when the current user last viewed this WorkBadge. If this value is null, this record might have been only referenced (`LastReferencedDate`) and not viewed.

### Message

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 32.0
- **Description:** The message accompanying the thanks badge.

### NetworkId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the [community](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.md) that this WorkBadge is associated with. This field is available only if digital experiences is enabled in your org.
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### RecipientId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. Salesforce unique ID for User who is the Recipient of Badge. Can’t be the same as `GiverId`

This is a relationship field.
- **Relationship name:** Recipient
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### RewardId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Salesforce unique ID for Reward given with badge (if Reward Badge)

### SourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Salesforce unique ID for Thanks record referenced to this badge.

This is a relationship field.
- **Relationship name:** Source
- **Relationship type:** masterdetail
- **Refers to:** WorkThanks

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WorkBadgeChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

