---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8730e26bbe89d38ae452ad8471fe4d1f46ff4146978c2795b4d58a03f29d865
title: cgcloud__Contract_Product__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__contract-product__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__contract-product__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07d4b0d11ac4111d3adadc2d86b104bff456cc312f15be0c65094a5e96666d8c
products:
  - Consumer Goods
---

# cgcloud__Contract_Product__c

Stores the details of the relationship between a customer contract and a product. With this object, you can capture product-specific agreements that are included in a customer contract. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Amount__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Discount on the promoted product.

### cgcloud__Consumer_Price__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Promoted price of the product.

### cgcloud__Contract__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Relation to the customer contract.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Contract__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Contract__c (Master object)

### cgcloud__Planned_Quantity__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Incremental quantity that the tactic causes.

### cgcloud__Product__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the product.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Product__r
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of the customer contract product.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    (HYPERLINK('/'&Id, $Label.cgcloud__record_link, '_top'))
    ```


### cgcloud__Sales_Org__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Reference to the sales org.
-   **Possible values**:

    -   `0000`
    -   `0001`
    -   `0002`
    -   `0003`

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Contract_Product__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Contract_Product__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Contract_Product__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Contract_Product__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Contract_Product__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

