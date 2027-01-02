---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c256c20ba23467cac33eb32ffffeaa0e2520238815821b6add7e02d0503c81e9
title: cgcloud__Vehicle_Warehouse__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__vehicle-warehouse__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__vehicle-warehouse__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 774854435da7748e1e3c474c52d46f6168fe2e32e1e4fbc7e03020aa3076d8d4
products:
  - Consumer Goods
---

# cgcloud__Vehicle_Warehouse__c

This object stores the relationship between a vehicle and a warehouse.  This object is available in API version 54.0 and later.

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
-   **Description**: Active flag.
-   **Default value**: `false`

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of the vehicle warehouse record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Sales_Org__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Sales org to which the vehicle warehouse belongs.
-   **Possible values**:

    -   `0000`
    -   `0001`
    -   `0002`
    -   `0003`

### cgcloud__Vehicle__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the vehicle.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Vehicle__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Vehicle__c (the master object)

### cgcloud__Warehouse__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the warehouse.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Warehouse__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Warehouse__c (the detail object)

## Associated Objects

### Associated Objects

This object contains these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Vehicle_Warehouse__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Vehicle_Warehouse__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Vehicle_Warehouse__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Vehicle_Warehouse__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Vehicle_Warehouse__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

