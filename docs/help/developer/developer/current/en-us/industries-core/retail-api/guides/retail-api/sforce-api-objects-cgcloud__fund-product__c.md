---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63833eee90af595d985d676cf9bac867e21c449fcdd4327982252134032f9951
title: cgcloud__Fund_Product__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__fund-product__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__fund-product__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d5bad8e325aa5967f303c3c42a61009b1301c24891f081e4ac2f799929bf41f
products:
  - Consumer Goods
---

# cgcloud__Fund_Product__c

A Fund object can be linked to multiple brands or categories based on the fund template settings. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Fund__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Fund record associated with the Product record.

    This is a relationship field.

-   **Relationship Name**: `cgcloud__Fund__r`
-   **Relationship Type**: Master-detail
-   **Refers To**: `cgcloud__Fund__c` (master object)

### cgcloud__Product_Description__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Associated product description.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/one/one.app#/sObject/" &  cgcloud__Product__c  & "/view",  cgcloud__Product__r.cgcloud__Description_1__c  )
    ```


### cgcloud__Product__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Product record associated with the Fund record.

    This is a relationship field.

-   **Relationship Name**: `cgcloud__Product__r`
-   **Relationship Type**: Lookup
-   **Refers To**: `Product2`

## Associated Objects

### Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgcloud__Fund_Product__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Fund_Product__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Fund_Product__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[cgcloud__Fund_Product__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Fund_Product__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

