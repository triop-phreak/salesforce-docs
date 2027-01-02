---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 227941b6f23957fd1bdec690c526f14082838f4a7b9994da6af273b02f3b463d
title: CampaignOptimizationPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-campaignoptimizationplan.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaignoptimizationplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a470858fd7f97c048450678602f283bcc6f14a804935367ebbc7c693ecddcc09
products:
  - Salesforce Platform
---
# CampaignOptimizationPlan

## Version

Introduced in API version 67.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### ActiveInterviewStageId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ActiveInterviewStage
- **Relationship type:** relationship
- **Refers to:** [CampaignInterviewStage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaigninterviewstage.html)

### BusinessUnitConfigId

- **Type:** id
- **Properties:** Filter, Group, Nillable, Sort

### CampaignId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** Campaign
- **Relationship type:** relationship
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html)

### CampaignOptimizationStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort

### Description

- **Type:** textarea
- **Properties:** Filter, Group, Nillable, Sort

### InclusionSegmentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** InclusionSegment
- **Relationship type:** relationship
- **Refers to:** MarketSegment

### IsArbiterManaged

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### MarketingProgramId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** MarketingProgram
- **Relationship type:** relationship
- **Refers to:** [MarketingProgram](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingprogram.html)

### MarketingStudioProjectId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** MarketingStudioProject
- **Relationship type:** relationship
- **Refers to:** MarketingStudioProject

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the Campaign Optimization Plan.

### SelectedChannels

- **Type:** textarea
- **Properties:** Nillable

### Status

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort

