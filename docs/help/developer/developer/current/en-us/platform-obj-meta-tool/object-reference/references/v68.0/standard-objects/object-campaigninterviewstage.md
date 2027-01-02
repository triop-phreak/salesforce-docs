---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8ea0854b532120cc8f53cce6333d45470c14e230008cb6c8bc01d5f9b336c2f
title: CampaignInterviewStage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-campaigninterviewstage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaigninterviewstage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 038146ffcf25a88e4ec721de27836919f7ae5dbad77484a9e5e7f5b63fba599d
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

