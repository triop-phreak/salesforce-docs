---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e586aef51f2427ab81b7556e08f0312916f4ca54483b944a50fe2d39d0eda385
title: SalesTransactionFulfillReq
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/standard-objects/sforce-api-objects-salestransactionfulfillreq.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-salestransactionfulfillreq.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2edcb9501058a53da362d557a31458b04bca4711cb040a2e4f0f0bce97230e0
products:
  - Revenue Cloud
---

# SalesTransactionFulfillReq

Represents the statuses of all the sub-orders that belong to the selected commercial or technical product. This object is available in API version 62.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### AssetizationStatus

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: Specifies the status of the assetization.

Valid values are:

-   `Completed`
-   `Failed`
-   `InProgress`
-   `NotStarted`
-   `Rejected`
-   `NotApplicable`- Available in API version 64.0 and later.

### DecompositionStatus

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: Specifies the status of the decomposition.

Valid values are:

-   `Completed`
-   `Failed`
-   `InProgress`
-   `NotStarted`
-   `Rejected`
-   `NotApplicable`- Available in API version 64.0 and later.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the sales transaction fulfillment request.

### OrchestrationGroupKey

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The identifier of the group of sales transactions that require synchronization before processing. This field is available in API version 63.0 and later.

### OwnerId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The ID of the user who created the request record.

This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### PlanCompositionStatus

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: For internal use only.

Valid values are:

-   `Completed`
-   `Failed`
-   `InProgress`
-   `NotStarted`
-   `Rejected`
-   `NotApplicable` - Available in API version 64.0 and later.

### PlanExecutionStatus

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Specifies the status of the plan execution.

Valid values are:

-   `InProgress`
-   `Frozen`
-   `Freezing`

### PlanId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The identifier of the plan.

This field is a relationship field.

-   **Relationship Name**: Plan
-   **Refers To**: FulfillmentPlan

### PreviousRequestId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The identifier of the previous fulfillment request.

This field is a relationship field.

-   **Relationship Name**: PreviousRequest
-   **Refers To**: SalesTransactionFulfillReq

### ReferenceObjectIdentifier

-   **Type**: reference
-   **Properties**: Filter, Group, idLookup, Nillable, Sort
-   **Description**: The ID of the sales transaction record. This field is available in API version 64.0 and later.

### SalesTransactionType

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: Specifies the type of sales transaction that's processed by the fulfillment request.

Valid values are `StandardOrder` or `GenericAdapter`—Available in API version 64.0 and later.

### Status

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: Specifies the overall status of the fulfillment.

Valid values are:

-   `Created`
-   `Freezing`
-   `Frozen`
-   `Fulfilled`
-   `Fulfilling`
-   `Rejected`
-   `Superseded`

### SubmissionType

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Specifies the type of sales transaction submission. This field is available in API version 69.0 and later.

Valid values are `Full` or `Partial`.

The default value is `Full`.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[SalesTransactionFulfillReqShare](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-share.md):** Sharing is available for the object.

