---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 813f6925cbcc5a0e123e3b06cd1a715a0ce97d96b6a4c08c96ae2cc9d7890f0c
title: AbnExperimentEngmtSgnlMtrc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-abnexperimentengmtsgnlmtrc.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-abnexperimentengmtsgnlmtrc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59fadcdfb8bf7fda3710ff513b0e47fad3b547203ed3817431dd4b37b746d569
products:
  - Salesforce Platform
---
# AbnExperimentEngmtSgnlMtrc

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### AbnExperimentEngmtSgnlMtrcDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** AbnExperimentEngmtSgnlMtrcDef
- **Relationship type:** relationship
- **Refers to:** AbnExperimentEngmtSgnlMtrcDef

### AbnExperimentId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** AbnExperiment
- **Relationship type:** masterdetail
- **Refers to:** [AbnExperiment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-abnexperiment.html)

### IsHigherBetter

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### IsPrimary

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### MetricId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** Metric
- **Relationship type:** polymorphic
- **Refers to:** [EngagementSignalMetric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementsignalmetric.html), [EngagementSignalCmpndMetric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementsignalcmpndmetric.html)

### OverallScoreWeight

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

