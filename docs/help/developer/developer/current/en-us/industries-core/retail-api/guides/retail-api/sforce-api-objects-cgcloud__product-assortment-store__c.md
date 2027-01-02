---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6799faa3da79485e7833afbf165a13cd4e2370897b691dcdd98773565f866e6
title: cgcloud__Product_Assortment_Store__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__product-assortment-store__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__product-assortment-store__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b3571e8025b9d32f9f2459134bd24b0762977aba9c8fea97e424f763bb85eb9
products:
  - Consumer Goods
---

# cgcloud__Product_Assortment_Store__c

The object holds the customers (stores) for which the Product assortment (authorization list) is valid. The store assignment is taken from the trade org hierarchy by the batch process that represents the listing finding. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Assortment__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the product assortment.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Assortment__r
-   **Relationship Type**: Master-detail
-   **Refers To**: Assortment (the detail object)

### cgcloud__Store__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the customer.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Store__r
-   **Relationship Type**: Master-detail
-   **Refers To**: Account (the master object)

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Product_Assortment_Store__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Product_Assortment_Store__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Product_Assortment_Store__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Product_Assortment_Store__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Product_Assortment_Store__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

