---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eabe4eae004f8abe15007c45a544b2ef59ac8306ee271dd42d53542553324386
title: AttribModelStageMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-attribmodelstagemetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attribmodelstagemetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b19b127e931687693d69367c47fe60dd0630ff9781e57ecd15c482bea03c3fe
products:
  - Salesforce Platform
---

# AttribModelStageMetric

Represents the engagement signal metrics that you select when you configure a funnel stage for an attribution configuration.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### AggregateFunction

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 66.0

### Alias

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Indicates the name of the output data metric. This name appears as the column name for the metric on the attribution output table.

### AttribModelStageId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Unique identifier that refers to the attribution configuration stage that uses this metric.
- **Relationship name:** AttribModelStage
- **Relationship type:** masterdetail
- **Refers to:** [AttribModelStage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attribmodelstage.html)

### AttribModelStageMetricDefId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** AttribModelStageMetricDef
- **Relationship type:** relationship
- **Refers to:** AttribModelStageMetricDef

### EngagementSignalMetricId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Unique identifier that refers to the engagement signal that defines this stage.
- **Relationship name:** EngagementSignalMetric
- **Relationship type:** relationship
- **Refers to:** [EngagementSignalMetric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementsignalmetric.html)

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The text label that identifies the attribution model stage metric.

## Usage

An engagement signal metric is an aggregation of an engagement signal data field. These metrics are reported in the attribution model dashboard. For example, sum of clicks on a link, number of products added to a cart, email sends, or distinct article downloads.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AttribModelStageMetricChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [AttribModelStageMetricFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [AttribModelStageMetricHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [AttribModelStageMetricOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [AttribModelStageMetricShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

