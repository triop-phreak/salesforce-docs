---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3f622688ff6d0ad0cdc0d9c44163f7eea5230ab565ef11284f427d96367a554
title: cgcloud__Order_Item_Inventory_Transaction__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__order-item-inventory-transaction__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__order-item-inventory-transaction__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d550820597e6e061864c66d0e0103d22f9daa09c60d3e2801f6302c4ebf46010
products:
  - Consumer Goods
---

# cgcloud__Order_Item_Inventory_Transaction__c

Holds the association details for the order item template, the inventory control template, and the inventory transaction template. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Active__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Attribute used to enable or disable the current template or record.
-   **Default value**: `true`

### cgcloud__Inventory_Control_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Inventory control template ID.

    This is a relationship field.

-   **Relationship Name**: `cgcloud__Inventory_Control_Template__r`
-   **Relationship Type**: Lookup
-   **Refers To**: `cgcloud__Inventory_Control_Template__c`

### cgcloud__Inventory_Transaction_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Inventory transaction template ID.

    This is a relationship field.

-   **Relationship Name**: `cgcloud__Inventory_Transaction_Template__r`
-   **Relationship Type**: Lookup
-   **Refers To**: `cgcloud__Inventory_Transaction_Template__c`

### cgcloud__Order_Item_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the Order item template ID.

    This is a relationship field.

-   **Relationship Name**: `cgcloud__Order_Item_Template__r`
-   **Relationship Type**: Master-detail
-   **Refers To**: `cgcloud__Order_Item_Template__c` (master object)

### cgcloud__Unique_Field_Display__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Technical field to verify that only one active record is used for display as `Yes`. Consists of:

    -   `Order_Item_Template.Id`
    -   `Active (True, False)`
    -   `User_For_Display (True, False)`

### cgcloud__Unique_Inventory_Templates__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Technical field to verify the uniqueness for the combination of order template, inventory control template, and inventory transaction template.

    -   `Inventory_Control_Template.Id`
    -   `Inventory_Transaction_Template.Id`

### cgcloud__Used_For_Display__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies the inventory template that's relevant for showing the current inventory balances in the disposal list.
-   **Default value**: `false`

## Associated Objects

### Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgcloud__Order_Item_Inventory_Transaction__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Order_Item_Inventory_Transaction__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Order_Item_Inventory_Transaction__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[cgcloud__Order_Item_Inventory_Transaction__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Order_Item_Inventory_Transaction__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

