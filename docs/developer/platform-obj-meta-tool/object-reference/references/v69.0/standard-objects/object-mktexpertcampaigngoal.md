---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0f3f2acb47df61712b7b1d3fd5119f9f5dea6a662961a1041cf0d7bf60308e6
title: MktExpertCampaignGoal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-mktexpertcampaigngoal.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mktexpertcampaigngoal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93c0f6bfd0cebeebf1a244b8eef2fe8ec8fb89ffbcbdad996994f8807af72e75
products:
  - Salesforce Platform
---
# MktExpertCampaignGoal

## Version

Introduced in API version 67.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### AttributionModelId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** AttributionModel
- **Relationship type:** relationship
- **Refers to:** [AttribModel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attribmodel.html)

### CampaignOptimizationPlanId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** CampaignOptimizationPlan
- **Relationship type:** relationship
- **Refers to:** [CampaignOptimizationPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaignoptimizationplan.html)

### EngagementSignalMetricId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** EngagementSignalMetric
- **Relationship type:** relationship
- **Refers to:** [EngagementSignalMetric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementsignalmetric.html)

### Target

- **Type:** double
- **Properties:** Filter, Nillable, Sort

