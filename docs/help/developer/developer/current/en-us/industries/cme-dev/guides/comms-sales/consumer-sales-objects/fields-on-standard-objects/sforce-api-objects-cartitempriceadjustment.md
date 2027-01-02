---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5569119ef6e8b6c368c85c22cb6e0a051d352bc459524d4d5b44a34d8aaad8a9
title: CartItemPriceAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/consumer-sales-objects/fields-on-standard-objects/sforce-api-objects-cartitempriceadjustment.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/sforce-api-objects-cartitempriceadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7b39fca123fe4b256ec75cf7302c4e8fb61a00aa1837538cb66b714dfcdd550
products:
  - Industry Solutions
---

# CartItemPriceAdjustment

Price adjustment for a cart item. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available with CMERLMB2CAddOn license.

**See Also**  


-   [CartItemPriceAdjustment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartitempriceadjustment.htm)

## Fields

### AppliedPriceAdjDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time on which the price adjustment was applied to the cart item.

### CouponCode

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the coupon code that was applied to the cart item.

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

### AdjustmentAction

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The amount deducted when the adjustment is applied.
-   **Default value**: `New`
-   **Possible values**:

    -   `Existing`
    -   `New`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CartItemPriceAdjustmentChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [CartItemPriceAdjustmentFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [CartItemPriceAdjustmentHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [CartItemPriceAdjustmentOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [CartItemPriceAdjustmentShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

