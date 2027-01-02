---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 415ed15f7838bcd205d829d0a475637ee6bff6e0a1a273824540b3883e4601b6
title: cgcloud__Tour_Object_Reference__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__tour-object-reference__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__tour-object-reference__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69b583b81e6eb3879cfbd542bcd917e0de56f8a78ac4076d6cc37c69e0ac04d7
products:
  - Consumer Goods
---

# cgcloud__Tour_Object_Reference__c

Stores the details of the object references of a tour. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__End_Of_Day__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The respective template is only available within the end-of-day activities of the tour.
-   **Default value**: `false`

### cgcloud__Order_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the order template.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Order_Template__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Order_Template__c

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of the tour object reference record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Signature_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the signature template.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Signature_Template__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Signature_Template__c

### cgcloud__Start_Of_Day__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The respective template is only available within the start-of-day activities of the tour.
-   **Default value**: `false`

### cgcloud__Tour__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the tour.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Tour__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Tour__c (Master object)

### cgcloud__Usage__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Usage of the referenced object.
-   **Possible values**:

    -   `ClbMeta.Visit`—Delivery Visit
    -   `SdoMeta.CashCheck`—Cash Check
    -   `SdoMeta.CashCheckIn`—Cash Check In
    -   `SdoMeta.CashCheckOut`—Cash Check Out
    -   `SdoMeta.Expenses`—Expenses
    -   `SdoMeta.ForcedTruckAudit`—Forced Truck Audit
    -   `SdoMeta.Order`—Delivery Document
    -   `SdoMeta.Payments`—Payment
    -   `SdoMeta.ProductCheckIn`—Product Check In
    -   `SdoMeta.ProductCheckOut`—Product Check Out
    -   `SdoMeta.TckIvcAddCorrection`—Truck Inventory Add Correction
    -   `SdoMeta.TckIvcSubCorrection`—Truck Inventory Subtract Correction
    -   `SdoMeta.TckIvcTransferInward`—Inward Truck Inventory Transfer
    -   `SdoMeta.TckIvcTransferOutward`—Outward Truck Inventory Transfer
    -   `SdoMeta.TruckAudit`—Truck Inventory Audit
    -   `SdoMeta.TruckInventory`—Truck Inventory
    -   `TmgMain.EndOfDay`—End of Day
    -   `TmgMain.StartOfDay`—Start of Day

### cgcloud__Visit_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the visit template.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Visit_Template__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Visit_Template__c

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Tour_Object_Reference__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Tour_Object_Reference__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Tour_Object_Reference__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Tour_Object_Reference__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Tour_Object_Reference__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

