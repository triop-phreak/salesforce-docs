---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 130c9f9d8c49de91cb2e693d3df0b1bf9d08235326b455232c98a43f637b03db
title: PersonalizationObjective
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-personalizationobjective.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationobjective.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c3813798bc6ca77975ecb7e7d3801330163a8979822e36032ffd8007370d74a
products:
  - Salesforce Platform
---
# PersonalizationObjective

Represents a specific business outcome that you want to achieve when creating a recommender.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### DataSpaceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Unique identifier that refers to the data space where an objective's resources originate. This is a required field.
- **Relationship name:** DataSpace
- **Relationship type:** relationship
- **Refers to:** DataSpace

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Text description of the personalization objective. This is an optional field.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** System or user-generated API name for the personalization objective. This is a required field.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The text label that identifies the personalization objective.

### PersonalizationObjectiveDefId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Relationship name:** PersonalizationObjectiveDef
- **Relationship type:** relationship
- **Refers to:** PersonalizationObjectiveDef

## Usage

Use this object to define a business objective. The personalized, targeted recommendations generated using deep learning algorithms are intended to help achieve this objective. For example, the objective “maximizing revenue” can return recommendations that aim to increase checkout frequency, increase cart value at checkout, or both.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PersonalizationObjectiveChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [PersonalizationObjectiveFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [PersonalizationObjectiveHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [PersonalizationObjectiveOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [PersonalizationObjectiveShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

