---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: caa830afcf32b3e3843a90c902ecb1a2a0895099687711bac16176773948ad8a
title: PersnlBatchDecision
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-persnlbatchdecision.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-persnlbatchdecision.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6ea7de51d01ed87a3ae85ab3e8b40019060a499615e3d3fd0c88607ea44159c
products:
  - Salesforce Platform
---
# PersnlBatchDecision

Represents a batch personalization that delivers personalization decisions (content or recommendations) to a customer segment.

## Version

Introduced in API version 64.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### ActivationTriggerType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Type of trigger that activates the batch personalization decision. The default value is `None` and
- **Possible values:**
  - **Automatic** — Automatic — Automatically On Job Completion
  - **None** — None

### BatchStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Status of the batch personalization decision. The default value is `Active` and
- **Possible values:**
  - **Active** — Active
  - **Error** — Error
  - **Paused** — Paused

### DataSpaceId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the data space from where batch personalization decision resources originate.
- **Relationship name:** DataSpace
- **Relationship type:** relationship
- **Refers to:** DataSpace

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Text description of the batch personalization decision.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique name of the batch personalization decision in the API.

### ErrorCode

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The issue that’s causing an error. The default value is `None` and
- **Possible values:**
  - **ConfigurationMissingError** — ConfigurationMissingError — A required configuration setting is missing.
  - **DpcJobError** — DpcJobError — A problem occurred during processing.
  - **Internal Error** — Internal Error — An internal error occurred during processing.
  - **ModelValidationError** — ModelValidationError — The model is invalid.
  - **None** — None

### InputDataModelObjectId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** InputDataModelObject
- **Relationship type:** relationship
- **Refers to:** MktDataModelObject

### IsRemote

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 65.0
- **Default value:** false

### LastRefresh

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### LastSuccessfulRefresh

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### LatestRefreshedStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort

### MarketSegmentId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** MarketSegment
- **Relationship type:** relationship
- **Refers to:** MarketSegment

### ModelRevision

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

### ModelVersion

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Required. The name of the batch personalization decision.

### OutputDataModelObjectId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** OutputDataModelObject
- **Relationship type:** relationship
- **Refers to:** MktDataModelObject

### PersnlBatchDecisionDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** PersnlBatchDecisionDef
- **Relationship type:** relationship
- **Refers to:** PersnlBatchDecisionDef

### RefreshMode

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** How the batch personalization data is refreshed. The default value is `FULL_REFRESH` and
- **Possible values:**
  - **FULL_REFRESH** — FULL_REFRESH — Generates new decisions for all members in a segment.
  - **INCREMENTAL** — INCREMENTAL — Generates decisions only for the new members added to the segment after the last run.

### Status

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort

## Usage

PersnlBatchDecision provides details about refresh modes, model versions, and refresh states for specific market segments.

