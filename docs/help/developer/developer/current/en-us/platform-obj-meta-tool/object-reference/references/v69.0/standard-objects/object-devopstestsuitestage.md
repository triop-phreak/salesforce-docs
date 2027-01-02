---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d9a9c3a08dbb3843e7f638f758db8aeea630e988edb8bec262a6eb1166ba350
title: DevopsTestSuiteStage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-devopstestsuitestage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestsuitestage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 114e14a19f4d0b04039527ed86d7e039828344525b4a156e3c2b19659b7671e3
products:
  - Salesforce Platform
---

# DevopsTestSuiteStage

Represents the association between a Test Suite and a Pipeline Stage within the DevOps process. It is used to configure which test suites are executed at specific pipeline stages and optionally link quality gates that must be evaluated before progressing through the deployment pipeline.

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DevopsPipelineStageTriggerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** References the pipeline stage trigger with which this test suite stage is associated.
- **Relationship name:** DevopsPipelineStageTrigger
- **Relationship type:** relationship
- **Refers to:** [DevopsPipelineStageTrigger](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelinestagetrigger.html)

### DevopsQualityGateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** References the quality gate that can be applied to validate deployment criteria for this stage.
- **Relationship name:** DevopsQualityGate
- **Relationship type:** relationship
- **Refers to:** [DevopsQualityGate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsqualitygate.html)

### IsQualityGateEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the associated quality gate is enabled and enforced for this test suite stage.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** System-generated unique identifier (auto-number) for the Lifecycle centre Test Suite Stage record.

### TestSuiteId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** References the Lifecycle centre Test Suite that is linked to this pipeline stage.
- **Relationship name:** TestSuite
- **Relationship type:** relationship
- **Refers to:** [DevopsTestSuite](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestsuite.html)

