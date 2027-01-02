---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe202fe0a6c3b5b296bb13a6f87291415e466d56452a06d7a4e441c33733c990
title: cgcloud__Historic_Product__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__historic-product__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__historic-product__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51c0e312b2151537e5548fd0c4ff0ecd76d0087424260287a9fc873fce3e9bc9
products:
  - Consumer Goods
---

# cgcloud__Historic_Product__c

Junction object between the Customer (`Account`) and Product (`Product__c`) objects. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the customer.

    This is a relationship field.

-   **Relationship Name**: `cgcloud__Account__r`
-   **Relationship Type**: Master-detail
-   **Refers To**: `Account` (Master object)

### cgcloud__Product__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the product.

    This is a relationship field.

-   **Relationship Name**: `cgcloud__Product__r`
-   **Relationship Type**: Lookup
-   **Refers To**: `Product2`

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the Detail page of the historic product record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, /*IMAGE("/img/func_icons/util/lookup20.gif", "View")*/"View", "_top")
    ```


### cgcloud__Visit_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the visit template-specific surveyed product (optional).

    This is a relationship field.

-   **Relationship Name**: `cgcloud__Visit_Template__r`
-   **Relationship Type**: Lookup
-   **Refers To**: `cgcloud__Visit_Template__c`

## Associated Objects

### Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgcloud__Historic_Product__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Historic_Product__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Historic_Product__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[cgcloud__Historic_Product__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Historic_Product__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

