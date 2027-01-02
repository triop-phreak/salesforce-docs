---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf2c7f935dc244af30b2856e8be0f7765abab69f4409b84f314d90a80e214b17
title: AttribModelStage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-attribmodelstage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attribmodelstage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b36220e9a92cfc17da88013ebee0077c4827f78eee66baeb5321ca0b74d34734
products:
  - Salesforce Platform
---

# AttribModelStage

Represents a funnel stage that’s used in a predefined or custom attribution configuration.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### AllocationWeight

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0

### AttribModelId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Unique identifier that refers to the attribution configuration that uses this stage. This is a required field.
- **Relationship name:** AttribModel
- **Relationship type:** masterdetail
- **Refers to:** [AttribModel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attribmodel.html)

### AttribModelStageDefId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** AttribModelStageDef
- **Relationship type:** relationship
- **Refers to:** AttribModelStageDef

### EngagementSignalEnum

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Picklist value that indicates the engagement signal that’s selected for an attribution stage. This value represents a step in a customer journey.

The accepted values are the engagement signals that are configured in the selected data space.

### EngagementSignalId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** EngagementSignal
- **Relationship type:** relationship
- **Refers to:** [EngagementSignal](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementsignal.html)

### EngagementSignalType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 65.0

### IsContentMatchRequired

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether to link item attribution from one funnel stage to the next. The default value is `false`, meaning not required. If you set this value to `true`, only engagement with the same item from the previous stage is linkable.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Text label that identifies the attribution model stage. This is a required field.

### Sequence

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** Indicates the position of a stage in its journey sequence, reflecting funnel engagement from start to finish. The funnel requires a minimum of two stages, with a maximum of four stages. Accepted values are `1`, `2`, `3`, or `4`.

### StageUnionGroupName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Name of a certain group of stages. It can be used to reference individual, consecutive stages as a combined group with a common name.

## Usage

Use this object to create attribution funnel stages. The funnel mirrors key touchpoints of an individual’s personalization journey, which you define by selecting an engagement signal and any relevant metrics. The order that you create stages in describes funnel engagement from start to finish.

For example, view a product, click the product, add it to cart, and submit the order. The funnel requires a minimum of two stages, with a maximum of four stages in a journey.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AttribModelStageChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [AttribModelStageFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [AttribModelStageHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [AttribModelStageOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [AttribModelStageShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

