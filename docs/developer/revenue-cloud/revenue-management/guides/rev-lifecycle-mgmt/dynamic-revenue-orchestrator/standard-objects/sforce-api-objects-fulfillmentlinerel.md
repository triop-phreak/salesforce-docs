---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9820b34bf309263821e80a1e8ea4c923f4460fc2b4d5366eb8486a28fba28480
title: FulfillmentLineRel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/standard-objects/sforce-api-objects-fulfillmentlinerel.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentlinerel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4147457e56c0e21513433eadf53f4f5d75698bede8ee701147c2d2fa094d75ae
products:
  - Revenue Cloud
---

# FulfillmentLineRel

Represents a relationship between two fulfillment order lines. This object is available in API version 61.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssociatedFoItemInventory

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: Inventory level for the associated fulfillment order item.

Valid values are:

-   `Included in Main Inventory`
-   `Not Included in Main Inventory`

This field is available in API version 63.0 and later.

### AssociatedFulfillOrderItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The identifier of the associated fulfillment order line item.

This field is a relationship field.

-   **Relationship Name**: AssociatedFulfillOrderItem
-   **Refers To**: FulfillmentOrderLineItem

### AssociatedLineRole

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The role of the associated fulfillment order line item.

Valid values are `BundleComponent` or `ClassificationComponent`—Product Classification Component.

### AssociatedQuanScaleMethod

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: Method used to scale the quantity of the associated order item summary relative to the main fulfillment order item.

Valid values are:

-   `Constant`
-   `Proportional`

The default value is `Proportional`.

This field is available in API version 63.0 and later.

### FulfillmentOrderId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the parent fulfillment order.

This field is a relationship field.

-   **Relationship Name**: FulfillmentOrder
-   **Refers To**: FulfillmentOrder

### MainFulfillOrderItemRole

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The role of the primary fulfillment order line item.

Valid value is `Bundle`.

### MainFulfillmentOrderItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the associated fulfillment order line item.

This field is a relationship field.

-   **Relationship Name**: MainFulfillmentOrderItem
-   **Relationship Type**: Master-detail
-   **Refers To**: FulfillmentOrderLineItem (the master object)

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the fulfillment order line relationship.

### ProductRelationshipTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The type of relationship between two assets.

This field is a relationship field.

-   **Relationship Name**: ProductRelationshipType
-   **Refers To**: ProductRelationshipType

