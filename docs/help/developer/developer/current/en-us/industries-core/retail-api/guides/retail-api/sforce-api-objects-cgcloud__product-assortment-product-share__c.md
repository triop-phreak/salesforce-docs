---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d5c96a3e76c53c1197b6d12675046a138825018f2a32214aff8a59c5609ad4d
title: cgcloud__Product_Assortment_Product_Share__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__product-assortment-product-share__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__product-assortment-product-share__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69ec25fbbfce1b31ec3c79ba1546749c939e1fb8ad7fa35def5a524fe995afe4
products:
  - Consumer Goods
---

# cgcloud__Product_Assortment_Product_Share__c

This object stores the details of categories that are assigned to a Product assortment. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Product_Assortment__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Assortment to which the categories are assigned.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Product_Assortment__r
-   **Relationship Type**: Master-detail
-   **Refers To**: Assortment (the master object)

### cgcloud__Product__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Category that's assigned to the assortment.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Product__r
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Record Link.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Product_Assortment_Product_Share__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Product_Assortment_Product_Share__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Product_Assortment_Product_Share__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Product_Assortment_Product_Share__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Product_Assortment_Product_Share__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

