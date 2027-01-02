---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7dde4d529c2314cc373bfe273558101b8f5d47a88717b392508e45dad6911fd3
title: PersonalizationDecision
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-personalizationdecision.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationdecision.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b1de3905f37c8ef95a51ac05d5beb098a25a7cc62a2e9f8d820efb10184df59
products:
  - Salesforce Platform
---
# PersonalizationDecision

Represents a set of targeting rules within a personalization point that determine an individual's eligibility to receive personalized content and the content to deliver.

## Version

Introduced in API version 61.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### DataSpaceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier that refers to the data space from where a personalization decision's resources originate. This is a required field.
- **Relationship name:** DataSpace
- **Relationship type:** relationship
- **Refers to:** DataSpace

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Text description of the personalization decision. This is an optional field.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** System or user-generated API name for the personalization decision. This is a required field.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The text label that identifies the personalization decision.

### PersonalizationDecisionDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** PersonalizationDecisionDef
- **Relationship type:** relationship
- **Refers to:** PersonalizationDecisionDef

### PersonalizationPointId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Unique identifier that refers to a personalization point.
- **Relationship name:** PersonalizationPoint
- **Relationship type:** masterdetail
- **Refers to:** [PersonalizationPoint](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationpoint.html)

### PersonalizerId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier that refers to the personalizer service called at runtime, which retrieves the necessary information for a decision response.
- **Relationship name:** Personalizer
- **Relationship type:** relationship
- **Refers to:** [PersonalizationRecommender](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationrecommender.html)

### Priority

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

### State

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0

## Usage

Use this object for defining and managing personalized responses. It includes targeting rules to determine eligibility and specifies the content to return, such as product recommendations.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PersonalizationDecisionChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [PersonalizationDecisionFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [PersonalizationDecisionHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [PersonalizationDecisionOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [PersonalizationDecisionShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

