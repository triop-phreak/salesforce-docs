---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 123c09e8131a89be9adab3524d310e700f1b42319dc23b47fdb7a2c42d56ed60
title: CampaignOptimizationPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-campaignoptimizationplan.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaignoptimizationplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5583cb8ab7b0debb3d2e2518e8467bdc20b14414b32cb75a199c0b1c2a73e894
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

