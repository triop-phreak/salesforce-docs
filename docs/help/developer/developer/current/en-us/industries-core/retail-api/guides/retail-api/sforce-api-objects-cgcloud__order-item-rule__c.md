---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d059d49ede9e45218a8117301cd130c136db0f6f58d177778b36b38fa3242a9
title: cgcloud__Order_Item_Rule__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__order-item-rule__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__order-item-rule__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 274c848183a7756799877228d5cb0b90f67085e653cd7adb67ca4525ee311316
products:
  - Consumer Goods
---

# cgcloud__Order_Item_Rule__c

Defines the rules handled by the pricing engine during the complex pricing calculation. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Effect__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Defines how the order item template affects the reference value determination.
-   **Possible values**:

    -   `+`—Add
    -   `-`—Subtract
    -   `n`—Neutral

### cgcloud__Item_Meta_Rule__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Defines how the rules apply to the order item template.
-   **Possible values**:

    -   `According to Price Effect`
    -   `All Items (Total)`
    -   `Delivery (excl. Free Item)`
    -   `Delivery (incl. Free Item)`
    -   `Returns Only`

### cgcloud__Order_Item_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the order item template object.

    This is a relationship field.

-   **Relationship Name**: `cgcloud__Order_Item_Template__r`
-   **Relationship Type**: Master-detail
-   **Refers To**: `cgcloud__Order_Item_Template__c` (master object)

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of the order item rule record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


## Associated Objects

### Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgcloud__Order_Item_Rule__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Order_Item_Rule__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Order_Item_Rule__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[cgcloud__Order_Item_Rule__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Order_Item_Rule__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

