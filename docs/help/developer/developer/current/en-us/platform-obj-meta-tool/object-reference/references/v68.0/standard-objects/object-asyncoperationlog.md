---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fed35fc2bc5bea6deae7a479d490480a4ec3ba3c83a3f2cf2f07124abac48fb
title: AsyncOperationLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-asyncoperationlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asyncoperationlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e3c04cec0f2039ad779b047fb31a1a216c663f6efd8862b05953468019aa15f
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

