---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7bb6a6b958cd9cad8d4151458f11d969407ce10f21507209d695e4631528568d
title: cgcloud__Payment_Tactic_Fund__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__payment-tactic-fund__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__payment-tactic-fund__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a9f13bc54783586ce7dd4ac2c6373820bbf543c47b6654ab8b5db63524958e6
products:
  - Consumer Goods
---

# cgcloud__Payment_Tactic_Fund__c

This object stores the relationship between the Fund and Payment Tactic junction objects. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastActivityDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Most recent date on which a user last performed an action on the record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Adjustment_Type__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Adjustment type of the payment.

### cgcloud__Amount__c

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Average amount of a specific tactic.

### cgcloud__Anchor_Customer__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Anchor customer of the fund.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Fund__r.cgcloud__Anchor_Account__r.Name
    ```


### cgcloud__Anchor_Product__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Anchor product of the fund.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Fund__r.cgcloud__Anchor_Product__r.Name
    ```


### cgcloud__Description__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Description of the fund.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Fund__r.cgcloud__Description__c
    ```


### cgcloud__Fund_Name__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Name of the fund.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Fund__r.Name
    ```


### cgcloud__Fund_Type__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Type of the fund.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Fund__r.cgcloud__Fund_Template__r.Name
    ```


### cgcloud__Fund__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the fund.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Fund__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Fund__c (the master object)

### cgcloud__Funding_Percent__c

-   **Type**: double
-   **Properties**: Create, Defaulted on create, Filter, Nillable, Sort, Update
-   **Description**: Value that drives the amount distribution for the fund.

### cgcloud__LE_Revenue__c

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Total value of KPI that's referenced in the Fund Template’s LE Revenue field,.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Fund__r.cgcloud__LE_Revenue__c
    ```


### cgcloud__LE_Volume__c

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Total value of the KPI that's referenced in the Fund Template’s LE Volume field.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Fund__r.cgcloud__LE_Volume__c
    ```


### cgcloud__Payment_Age__c

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Reads the Payment Age off of the related Payment record. This field is helpful for reporting purposes.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Payment_Tactic__r.cgcloud__Payment__r.cgcloud__Payment_Age__c
    ```


### cgcloud__Payment_Anchor__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: References to the name of the Payment Anchor with which the Payment Tactic is associated.

    This field is a calculated field.

    This field is available in API version 55.0 and later.

-   **Formula**:

    
    ```nolang
    cgcloud__Payment_Tactic__r.cgcloud__Payment__r.cgcloud__Payment_Anchor__r.Name
    ```


### cgcloud__Payment_Status__c

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Status of the payment to which this record is assigned.

### cgcloud__Payment_Tactic__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Payment Tactic.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Payment_Tactic__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Payment_Tactic__c

### cgcloud__Payment_Type__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Reads the Payment Type off of the related Payment record. This field is helpful for reporting purposes.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Payment_Tactic__r.cgcloud__Payment__r.cgcloud__Payment_Type__c
    ```


### cgcloud__Promotion_Anchor__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: References to the Tactic Anchor name with which the Payment Tactic is associated.

    This field is a calculated field.

    This field is available in API version 55.0 and later.

-   **Formula**:

    
    ```nolang
    cgcloud__Payment_Tactic__r.cgcloud__Tactic__r.cgcloud__Anchor__c
    ```


### cgcloud__Promotion_Tactic__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: References to the Promotion Tactic with which the Payment Tactic is associated.

    This field is a calculated field.

    This field is available in API version 55.0 and later.

-   **Formula**:

    
    ```nolang
    cgcloud__Payment_Tactic__r.cgcloud__Promotion_Tactic__c
    ```


## Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Payment_Tactic_Fund__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Payment_Tactic_Fund__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Payment_Tactic_Fund__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Payment_Tactic_Fund__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Payment_Tactic_Fund__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

