---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 982e4e9fdb234cf1e21c53a966a9113d819a74f810f81355da24f5ab6fb8fe28
title: cgcloud__Order_Item__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__order-item__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__order-item__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: faa8f531e416521ac01f858b9fe50c436c8ca5bbb6adddeb2164e782da76edec
products:
  - Consumer Goods
---

# cgcloud__Order_Item__c

Stores the details of the order item object. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Base_Price_Receipt__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Basic product price in receipt currency.

### cgcloud__Base_Price__c

-   **Type**: double
-   **Properties**: Create, Defaulted on create, Filter, Nillable, Sort, Update
-   **Description**: Stores the Value of the item, specified in the appropriate product condition.

### cgcloud__Check_In_Reason_Code__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Allows the specification of a reason if the checked-in product quantity doesn't adhere to the expected product quantity that's given via product inventory.
-   **Possible values**:

    -   `Broken`
    -   `Misc.`
    -   `Miscounting`—Miscounting Check Out
    -   `NoDoc`—Pick up without doc.
    -   `Stolen`

### cgcloud__Consumer_Quantity__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Ordered quantity expressed in consumer quantity units.

### cgcloud__Discount__c

-   **Type**: percent
-   **Properties**: Create, Defaulted on create, Filter, Nillable, Sort, Update
-   **Description**: Manual discount given by the user.

### cgcloud__Erp_Id__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of this order entry for the ERP system.

### cgcloud__Free_Item_Creation_Step__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores a reference to the step that generates the free item.

### cgcloud__Gross_Value_Receipt__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Gross value in receipt currency.

### cgcloud__History__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The item, which has been added to the disposal list, has been ordered in a former sales document. (The item belongs to a former sales document of the same business partner and of the same sales document template.)
-   **Default value**: `false`

### cgcloud__Left_Quantity__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Item quantity that's left on the truck after product check-in.

### cgcloud__Listed__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the product exists in an authorization list of the order.
-   **Default value**: `false`

### cgcloud__Modification_Reason__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies a reason if preordered product quantity has been modified on the mobility device.
-   **Possible values**:

    -   `BadPrd`—Bad Product
    -   `CpFailed`—Pricing failed
    -   `DmgByDriver`—Damage by driver
    -   `FGReturn`—Full good return
    -   `IncOrder`—Incorrect order
    -   `Less`—Client wants less
    -   `Misc`—Miscellaneous
    -   `MissCount`—Misscounting
    -   `More`—Client wants more
    -   `Nopayment`—No payment
    -   `OutTrStock`—Out of Truck Stock
    -   `TMStock`—Too much stock
    -   `TckTransfer`—Truck transfer
    -   `WrDel`—Wrong delivery
    -   `WrongPrd`—Wrong product

### cgcloud__Order_Item_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the order item template with which the Order Item is associated.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Order_Item_Template__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Order_Item_Template__c

### cgcloud__Order__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the order with which the Order Item is associated.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Order__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Order__c (Master object)

### cgcloud__Out_Of_Stock__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether the product is out of stock.
-   **Default value**: `false`

### cgcloud__Parent_Order_Item__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to a parent Order Item. (For example, for a free item, the ordered item that caused the free item. It's used in complex pricing on mobility devices.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Parent_Order_Item__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Order_Item__c

### cgcloud__Parent_Type__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Defines the parent to which the free item is related. It can be related to an Order Item. If the free item related to the Order header type is Order, then Parent_Order_Item is filled.
-   **Possible values**:

    -   `Item`
    -   `Order`
    -   `Reward`

### cgcloud__Price_Receipt__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Calculated price of the item in the receipt or document currency.

### cgcloud__Price__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Calculated price of the item in the domestic currency.

### cgcloud__Pricing_Info_1__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Additional pricing information field that stores the calculated value in the Order Item level.

### cgcloud__Pricing_Info_2__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Additional pricing information field for storing calculated value in the Order Item level.

### cgcloud__Pricing_Info_3__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Additional pricing information field for storing calculated value in the Order Item level.

### cgcloud__Pricing_Info_4__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Additional pricing information field for storing calculated value in the Order Item level.

### cgcloud__Pricing_Info_5__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Additional pricing information field for storing calculated value in the Order Item level.

    This field is available in API version 55.0 and later.


### cgcloud__Pricing_Info_6__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Additional pricing information field for storing calculated value in the Order Item level.

    This field is available in API version 55.0 and later.


### cgcloud__Pricing_Info_7__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Additional pricing information field for storing calculated value in the Order Item level.

    This field is available in API version 55.0 and later.


### cgcloud__Pricing_Info_8__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Additional pricing information field for storing calculated value in the Order Item level.

    This field is available in API version 55.0 and later.


### cgcloud__Pricing_Info_9__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Additional pricing information field for storing calculated value in the Order Item level.

    This field is available in API version 55.0 and later.


### cgcloud__Pricing_Info_10__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Additional pricing information field for storing calculated value in the Order Item level.

    This field is available in API version 55.0 and later.


### cgcloud__Pricing_Information__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Stores conditions that were used to calculate pricing.

### cgcloud__Product__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Product ID of the selected product.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Product__r
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### cgcloud__Promoted__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether a promotion is available in the relevant period.
-   **Default value**: `false`

### cgcloud__Promotion_Reward__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the reward that belongs to the Order Item.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Promotion_Reward__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Promotion_Reward__c

### cgcloud__Promotion__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the promotion if the product of the item originates from a selectable promotion.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Promotion__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Promotion__c

### cgcloud__Quantity__c

-   **Type**: double
-   **Properties**: Create, Defaulted on create, Filter, Nillable, Sort, Update
-   **Description**: Quantity of this product.

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Hyperlink to the detail page of the record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Special_Price_Receipt__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Specifies a reduced price for an item that's used to calculate the item value, if specified. This attribute can be edited only if the Order item template allows the consideration of the special price.

### cgcloud__Special_Price__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Specifies a reduced price for an item that's used to calculate the item value, if specified. This attribute can be edited only if the sales document item template allows the consideration of the special price.

### cgcloud__Suggested_Quantity__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Contains the suggested order quantity that's been calculated via an algorithm or that's given by a relevant promotion.

### cgcloud__Target_Quantity__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Product checkout quantity for the tour that the HOST interface specifies.

### cgcloud__UoM__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Unit Of Measure.
-   **Possible values**:

    -   `ConsumerUnit`
    -   `Layer`
    -   `Pallet`
    -   `SalesUnit`

### cgcloud__Value_Receipt__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Calculated value of the item in the receipt or document currency.

### cgcloud__Value__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Calculated value of the item in the domestic currency.

### cgcloud__Voided__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether a disposal list item is voided.
-   **Default value**: `false`

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Order_Item__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Order_Item__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Order_Item__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Order_Item__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Order_Item__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

