---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc267e5d0a6a79a8b9d5a06445f9691498fcc184d37d9d4c31505f376e0526a1
title: CampaignInterviewStage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-campaigninterviewstage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaigninterviewstage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a886e7aed5903a3473b0dd198be94a4ae616466c78c4cd7ddc9b15b1394cdca1
products:
  - Salesforce Platform
---

# CampaignInterviewStage

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApprovalStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### CampaignExecutionInfo

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### CampaignOptimizationPlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** CampaignOptimizationPlan
- **Relationship type:** relationship
- **Refers to:** [CampaignOptimizationPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaignoptimizationplan.html)

### ChangeIntentInfo

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### ContentPreviewInfo

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### EligibilityCriteriaInfo

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### FlowPreviewInfo

- **Type:** textarea
- **Properties:** Create, Nillable, Update

