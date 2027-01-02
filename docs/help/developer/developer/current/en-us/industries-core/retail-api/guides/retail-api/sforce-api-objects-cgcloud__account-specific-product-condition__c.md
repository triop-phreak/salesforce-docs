---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b53eb7536821f1a95ca193fd5cb81157f22182c7243c608a3335043d7569330
title: cgcloud__Account_Specific_Product_Condition__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__account-specific-product-condition__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-specific-product-condition__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5379b05f6e10f1a7b18de16ecd9b1de4c2b59e299e98776895b6d2a8b76b8f13
products:
  - Consumer Goods
---

# cgcloud__Account_Specific_Product_Condition__c

Holds the relation between a customer and the condition template. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of this record.

### cgcloud__Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to customer.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account__r
-   **Relationship Type**: Master-detail
-   **Refers To**: Account (the master object)

### cgcloud__Condition_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the condition template.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Condition_Template__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Condition_Template__c

### cgcloud__Price_List_Type__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Type of a price list.
-   **Possible values**:

    -   `NotRelevant`—Not Relevant
    -   `WS1999`—WS1999 - Wholesaler
    -   `WS2000`—WS2000 - Direct Customer

### cgcloud__Price_Type__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Type or usage of a price.
-   **Possible values**:

    -   `NotRelevant`—Not Relevant
    -   `consumer`—Consumer
    -   `factory`—Factory

### cgcloud__Product_Description__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Description of the product.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Product__r.cgcloud__Description_1__c
    ```


### cgcloud__Product__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the product.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Product__r
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### cgcloud__Quantity__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Used for quantity discounts.

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of the account-specific product conditions record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Valid_From__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The date from when the entry is valid.

### cgcloud__Valid_Thru__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The date until when the entry is valid.

### cgcloud__Value__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Specifies the value of a condition.

## Associated Objects

### Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgcloud__Account_Specific_Product_Condition__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Account_Specific_Product_Condition__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Account_Specific_Product_Condition__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[cgcloud__Account_Specific_Product_Condition__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Account_Specific_Product_Condition__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

