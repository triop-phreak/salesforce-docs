---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee702aa8d7d2de4227f24e3b0803b08f0f79c2876993f9b5eaf33dee2763450a
title: AbnExperimentEngmtSgnlMtrc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-abnexperimentengmtsgnlmtrc.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-abnexperimentengmtsgnlmtrc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fd0539416c801f918f1ead3dd4c1c4f3b58d9f3e779b958b293a0c6d9659f54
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

