---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f32745de3d0b308e18e1bfb687a601618dfca24ca5e1f2a0d6b12b28c0b10852
title: ImpactStrategy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/outcome-management/object-reference/outcome-management-apis-impactstrategy.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/outcome-management-apis-impactstrategy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fb8d1c9c6946ae4f4f9871145341699887f5e406834c12d6ede3a6a536c034d
products:
  - Nonprofit
---

# ImpactStrategy

Represents a high-level strategy to affect change in an individual, population, stakeholder, or the environment. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available in products that include the Outcome Management license where Outcome Management is enabled and the Manage Outcomes system permission is assigned to users.

## Fields

### Description

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The description about the impact strategy.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Date and time when a user last referenced this impact strategy.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Date and time when a user last viewed this impact strategy.

### Level

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the level or scope of the impact strategy.
- **Possible values**:

  - `Department`
  - `Organizational`
  - `Program`

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the impact strategy.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who owns the impact strategy.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### ParentImpactStrategyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The associated parent impact strategy.

  This field is a relationship field.

- **Relationship Name**: ParentImpactStrategy
- **Relationship Type**: Lookup
- **Refers To**: ImpactStrategy

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Specifies the status of the impact strategy.
- **Possible values**:

  - `Active`
  - `Canceled`
  - `Completed`
  - `Planned`

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the type of the impact strategy.
- **Possible values**:

  - `External Requirement`
  - `Logic Model`
  - `Strategic Plan`
  - `Theory of Change`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ImpactStrategyFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ImpactStrategyHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ImpactStrategyOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [ImpactStrategyShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
