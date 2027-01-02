---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6359cdeaed138ab4509b71d96ff5ad68baceeced9f1b1df3fa3d17b994874228
title: cgcloud__Warehouse_Product__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__warehouse-product__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__warehouse-product__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bfcd5a92bb30183d367e48979bdc85b549c2cc77a20c4a1fedfbe25ee36f120
products:
  - Consumer Goods
---

# cgcloud__Warehouse_Product__c

Stores the relationship between a warehouse and a product. This object is available in API version 54.0 and later.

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

### cgcloud__Product__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the product object.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Product__r
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of the warehouse product record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Sales_Org__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Sales org of the vehicle’s warehouse.

    This field is reserved for future use.

-   **Possible values**:

    -   `0000`
    -   `0001`
    -   `0002`
    -   `0003`

### cgcloud__Warehouse__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the warehouse object.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Warehouse__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Warehouse__c (Master object)

## Associated Objects

### Associated Objects

This object contains these associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgcloud__Warehouse_Product__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Warehouse_Product__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Warehouse_Product__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Warehouse_Product__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Warehouse_Product__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

