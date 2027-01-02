---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbf6936d4fbabc55778e59f3f6cf0760722ec7f5f86939cacac243e4a60ab2dd
title: BillSchdCreatedEventDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/platform-events/sforce-api-objects-billschdcreatedeventdetail.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-billschdcreatedeventdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f110ab73b17d18a718a679c7a1aaa9c916d0941fcca4be5c0eae74f0c7f07335
products:
  - Revenue Cloud
---

# BillSchdCreatedEventDetail

Contains details about each order item in the `/commerce/invoicing/billing-schedules/actions/create` request and any errors that occurred while processing the request. This object is included in an `BillingScheduleCreatedEvent` message. You can't subscribe to the `BillSchdCreatedEventDetail` platform event directly. This object is available in API version 63.0 and later.

## Supported Calls

`describeSObjects()`

## Special Access Rules

This object is available when Billing is enabled in your org.

## Fields

### BillingScheduleId

-   **Type**: reference
-   **Properties**: Nillable
-   **Description**: If the request was successful, this field contains the ID of the billing schedule for the order item.

This field is a relationship field.

-   **Relationship Name**: BillingSchedule
-   **Refers To**: BillingSchedule

### ErrorCode

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: If the request wasn’t successful, this field contains the error code.

### ErrorMessage

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: If the request wasn’t successful, this field contains the error message.

### EventUuid

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: A universally unique identifier (UUID) that identifies a platform event message.

### IsSuccess

-   **Type**: boolean
-   **Properties**: Defaulted on create
-   **Description**: Indicates whether the request to create a billing schedule for the order item is successful (`true`) or not (`false`).

The default value is `false`.

### OrderItemId

-   **Type**: reference
-   **Properties**:
-   **Description**: The ID of the order item used in the ` /actions/standardCreateBillingScheduleFromOrderItem` REST request.

This field is a relationship field.

-   **Relationship Name**: OrderItem
-   **Refers To**: OrderItem

