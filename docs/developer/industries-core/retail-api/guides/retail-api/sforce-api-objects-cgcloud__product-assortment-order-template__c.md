---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ceec6830104bcf76fd35310a7d12df457db5c99db9651bb9067465ca52623fc1
title: cgcloud__Product_Assortment_Order_Template__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__product-assortment-order-template__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__product-assortment-order-template__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0a1214e10562df0463e4a1e327427f1af08be6d280351dd4cd2c76f82bfaf6a
products:
  - Consumer Goods
---

# cgcloud__Product_Assortment_Order_Template__c

Stores the details of the relationship between product assortment and order template. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Order_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Reference to a order template assigned to the assortment.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Order_Template__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Order_Template__c (the detail object)

### cgcloud__Product_Assortment__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the assortment to which the order template relation belongs.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Product_Assortment__r
-   **Relationship Type**: Master-detail
-   **Refers To**: Assortment (the master object)

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of the product assortment order template record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Product_Assortment_Order_Template__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Product_Assortment_Order_Template__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Product_Assortment_Order_Template__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Product_Assortment_Order_Template__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Product_Assortment_Order_Template__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

