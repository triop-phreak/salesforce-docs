---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 069511d40aa72662e23e4ddc20bca4633a0e13a6d75fe856449f8b1fdd957b10
title: WorkBadgeDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-workbadgedefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workbadgedefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac897690e33a514fe40c93cf48bb9a61aed00dd8f37b10b8551f7f5056bdf09f
products:
  - Salesforce Platform
---
# WorkBadgeDefinition

Represents the attributes of a badge including the badge name, description, and image. Each WorkBadge record must have a lookup to a WorkBadgeDefinition since badge attributes (like badge name) are derived from the WorkBadgeDefinition object.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** Required. Limit: 4000 characters. The description of the badge and what it means to receive this badge.

### GivenBadgeCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of badges given per user or across all users.

**note:** This field can’t be added in a list view or referenced in a formula field.

### ImageUrl

- **Type:** url
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. This is the badge image that will be displayed in the UI. Use DocumentID or ImageURL.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Represents whether a WorkBadgeDefinition is active and available in the UI and API.

### IsCompanyWide

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Represents a special class of badges known as Company Badges. Company badges are visible to the entire company and visible in specific list view filters.

**note:** If this field is selected, everyone within the user’s network will be able to give the badge automatically. If this field is not selected, people with sharing must be added to the badge’s access list in order to give the badge.

### IsLimitPerUser

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the badge limit is per user (`true`) or across all users (`false`). The default value is `false`.

### IsRewardBadge

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the badge is a reward badge (`true`) or not (`false`).

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The time stamp that indicates when the current user last viewed a record that is related to this WorkBadgeDefinition.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The time stamp that indicates when the current user last viewed this WorkBadgeDefinition. If this value is null, this record might have been only referenced (`LastReferencedDate`) and not viewed.

### LimitNumber

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The badge limit per user or across all users.

### LimitStartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The start date of the badge limit. The date can be reset to the current date.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. Name of the Badge. **Label:** Badge Title.

### NetworkId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the community that this WorkBadgeDefinition is associated with. This field is available only if digital experiences is enabled in your org.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Salesforce User ID for User who is the Owner of the WorkBadgeDefinition record (usually the creator of the record)

This is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### RewardFundId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Salesforce unique ID for the WorkRewardFund that is associated with this WorkBadgeDefinition. WorkBadgeDefinition records with a RewardFundID indicate a Reward Badge.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WorkBadgeDefinitionChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [WorkBadgeDefinitionFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [WorkBadgeDefinitionHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [WorkBadgeDefinitionOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [WorkBadgeDefinitionShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

## Additional Considerations and Related Objects

WorkBadgeDefinition has a field called `ImageUrl` that references a DocumentID. This is a required field for creating a Badge.

To grant “giver” access to a WorkBadgeDefinition, you must also create the [WorkAccess](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workaccess.md) (and the related WorkAccessShare records.

Each WorkBadgeDefinition has an `ImageUrl` field that must be populated with a DocumentID of the Document record containing the badge image.

