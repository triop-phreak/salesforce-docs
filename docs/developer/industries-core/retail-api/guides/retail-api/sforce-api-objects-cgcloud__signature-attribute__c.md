---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb012e1a177d5b8c6e4ccdfa8653621117adc5cca05f5f99cfd5693aa82b251b
title: cgcloud__Signature_Attribute__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__signature-attribute__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__signature-attribute__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc55e6a5eac20c83d71835851b16347db770830af0ba8f34fb21cd27aa4ff8c3
products:
  - Consumer Goods
---

# cgcloud__Signature_Attribute__c

Entity that stores the attributes and values for signatures. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Attribute__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Attribute combinations.
-   **Possible values**:

    -   `ASN`
    -   `ActualAmount`
    -   `Amount`
    -   `Cashier`
    -   `Checker`
    -   `Customer`
    -   `CustomerId`
    -   `Date`
    -   `Difference`
    -   `Driver`
    -   `Guard`
    -   `InvoiceId`
    -   `LineItems`
    -   `Original`
    -   `Time`
    -   `TourId`
    -   `VehicleId`
    -   `Warehouse`
    -   `WarehouseId`

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Name of the record link.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Signature__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the Signature record.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Signature__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Signature__c (the master object)

### cgcloud__Value__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Value of the attribute.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Signature_Attribute__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Signature_Attribute__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Signature_Attribute__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Signature_Attribute__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Signature_Attribute__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

