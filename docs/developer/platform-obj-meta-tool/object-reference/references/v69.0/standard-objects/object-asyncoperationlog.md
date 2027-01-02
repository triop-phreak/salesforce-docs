---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a196730d819881b036fa294ccc3fae3275e5786558ef967c7518e517efed11b9
title: AsyncOperationLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-asyncoperationlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asyncoperationlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 437dcb8a63131b2d6dde766fe4122343704158011fd23d8dd152ea79039d82e1
products:
  - Salesforce Platform
---

# AsyncOperationLog

Represents an async operations log containing progress and status information about external synchronizations to the Omnichannel Inventory service.

## Version

Introduced in API version 51.0.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`

## Special Access Rules
- This object is only available in Omnichannel Inventory orgs.

## Fields

### AsyncOperationNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The auto-generated number assigned to the operation.

### CompletedWorkUnits

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 67.0
- **Description:** Number of work units completed so far for this async operation (the numerator of a progress fraction). Used to render progress.

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Description of the operation.

### Error

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The error message for the operation. Applies only if the operation has an error.

### ExternalReference

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The unique external reference ID per type.

### FinishedAt

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time the operation finished.

### LastStatusUpdateAt

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time the status of the operation was last updated.

### ParentAsyncOperationLogId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 67.0
- **Description:** Parent async operation for hierarchical async operations (self-reference). Set on a child AsyncOperationLog to point at its parent's record id; null for root/top-level operations. Cascade delete removes children when the parent is deleted. Enables parent-to-children and child-to-parent traversal (for example, a routing simulation run and its per-rule-group child operations).
- **Relationship name:** ParentAsyncOperationLog
- **Relationship type:** relationship
- **Refers to:** [AsyncOperationLog](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asyncoperationlog.html)

### RelatedRecordId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** The related record ID for the async request.

This field is a polymorphic relationship field.
- **Relationship name:** RelatedRecord
- **Relationship type:** polymorphic
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html), [OrderItemSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemsummary.html)

### Request

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The request sent to the external service.

### Response

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The full response from the external service.

### StartedAt

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time the operation started.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The status of the operation.
- **Possible values:**
  - **Completed** — Completed
  - **Error** — Error
  - **In Progress** — In Progress
  - **New** — New

### TotalWorkUnits

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 67.0
- **Description:** Total number of work units for this async operation (the denominator of a progress fraction). Used to render progress.

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of operation that is being tracked.
- **Possible values:**
  - **CancelAsset** — CancelAsset — This value is available in API version 60.0 and later.
  - **CreateAsset** — CreateAsset — This value is available in API version 60.0 and later.
  - **CancelOrderItemSummaries** — CancelOrderItemSummaries
  - **ImportInventory** — ImportInventory
  - **LocationManagement** — LocationManagement
  - **OrderSummaryAdjustmentAggregate** — OrderSummaryAdjustmentAggregate

