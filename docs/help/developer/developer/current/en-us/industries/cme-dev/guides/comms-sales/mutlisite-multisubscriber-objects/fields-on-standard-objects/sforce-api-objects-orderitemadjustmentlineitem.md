---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51671eb1f54e5c7a5b5f7d56cffd55d0466cfd6a482ae23f81327046787efe61
title: OrderItemAdjustmentLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/mutlisite-multisubscriber-objects/fields-on-standard-objects/sforce-api-objects-orderitemadjustmentlineitem.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/sforce-api-objects-orderitemadjustmentlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa06ad3f9df7c237ed15706fb813106d3fddd273bb53cef2f5d3dbda4885fd92
products:
  - Industry Solutions
---

# OrderItemAdjustmentLineItem

An adjustment that has been made to an order item. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AdjCommitmentEndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the adjustment commitment ends.

### AdjEffectiveEndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The effective date and time when the adjustment started.

### AdjEffectiveStartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The effective date and time when the adjustment ended.

### AdjustmentAction

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Specifies the action taken on the adjustment.
-   **Default value**: `New`
-   **Possible values**:

    -   `Existing`
    -   `New`

### AppliedAdjustmentAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The amount deducted when the adjustment is applied.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [OrderItemAdjustmentLineItemChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [OrderItemAdjustmentLineItemFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [OrderItemAdjustmentLineItemHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [OrderItemAdjustmentLineItemOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [OrderItemAdjustmentLineItemShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

