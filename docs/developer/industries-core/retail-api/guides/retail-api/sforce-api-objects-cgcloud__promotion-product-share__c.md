---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbc149d247e303aa21b43a9f97257be739bf0dba90b607b500bfe8c9e50e10f4
title: cgcloud__Promotion_Product_Share__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__promotion-product-share__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-product-share__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28fe41d0eb984568dc329a7f523f98c9cc1197c3ede053ae6fa9bf32af652e73
products:
  - Consumer Goods
---

# cgcloud__Promotion_Product_Share__c

This object holds the details of categories that are assigned to a promotion. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Parent_Promotion_Product_Share__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Link to the parent promotion link for this record.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Parent_Promotion_Product_Share__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Promotion_Product_Share__c

### cgcloud__Product__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Category that's assigned to the promotion.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Product__r
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### cgcloud__Promotion__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the Promotion to which categories are assigned.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Promotion__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Promotion__c (the master object)

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Promotion_Product_Share__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Promotion_Product_Share__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Promotion_Product_Share__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Promotion_Product_Share__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Promotion_Product_Share__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

