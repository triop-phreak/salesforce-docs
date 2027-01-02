---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9dbf456af393444cdb7b5f89ecf9827f1ebedfca0da0ef89e58fda615b5e229
title: StageTransitionEntryChangeEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-stagetransitionentrychangeevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-stagetransitionentrychangeevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 293f10f7c02bc9ec9f2ce9c50bc9ea121c9db22c42a1e37de6d1ac2599be8ea4
products:
  - Salesforce Platform
---
# StageTransitionEntryChangeEvent

## Version

Introduced in API version 62.0.

## Supported Calls

`describeSObjects()`, `retrieve()`

## Fields

### AdhocEntryComments

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 68.0

### AdhocEntryReason

- **Type:** picklist
- **Properties:** Nillable
- **Introduced:** API version 68.0

### ChangeEventHeader

- **Type:** complexvalue

### FromStageValueId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** FromStageValueId
- **Relationship type:** relationship
- **Refers to:** StageValue

### FulfillmentPlanId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** FulfillmentPlanId
- **Relationship type:** relationship
- **Refers to:** FulfillmentPlan

### IsAdhocEntry

- **Type:** boolean
- **Properties:** Defaulted on create
- **Introduced:** API version 68.0
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Nillable
- **Description:** The name of the StageTransitionEntryChangeEvent.

### ReferenceRecord

- **Type:** string
- **Properties:** Nillable

### ReplayId

- **Type:** string
- **Properties:** Nillable

### StageTransitionId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** StageTransitionId
- **Relationship type:** relationship
- **Refers to:** StageTransition

### StageTransitionPlanStatus

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist

### ToStageValueId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** ToStageValueId
- **Relationship type:** relationship
- **Refers to:** StageValue

