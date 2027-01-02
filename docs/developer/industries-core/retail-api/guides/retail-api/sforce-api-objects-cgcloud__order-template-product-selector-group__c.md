---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6545a4fb869c3e7f2a8ed5b0f015bdc72e474f253be8b5e58057db87526e6f9
title: cgcloud__Order_Template_Product_Selector_Group__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__order-template-product-selector-group__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__order-template-product-selector-group__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9ffde23974541853ec8157842bd41a327eba1080e4e5f73736289d9594b9a6c
products:
  - Consumer Goods
---

# cgcloud__Order_Template_Product_Selector_Group__c

Stores the relation between Order Template and Product selection. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Default__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Default flag.
-   **Default value**: `false`

### cgcloud__Level_1__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Product Selector Level 1.
-   **Possible values**:

    -   `All`
    -   `Basket`
    -   `Brand`
    -   `Category`
    -   `History`
    -   `New`
    -   `OutOfStock`
    -   `Promotion`
    -   `SubCategory`

### cgcloud__Level_2__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Product Selector Level 2.
-   **Possible values**:

    -   `Brand`
    -   `Category`
    -   `Promotion`
    -   `SubCategory`

### cgcloud__Order_Template_Id__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the Order template.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Order_Template_Id__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Order_Template__c (Master object)

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Hyperlink to the detail page of the record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Order_Template_Product_Selector_Group__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Order_Template_Product_Selector_Group__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Order_Template_Product_Selector_Group__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Order_Template_Product_Selector_Group__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Order_Template_Product_Selector_Group__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

