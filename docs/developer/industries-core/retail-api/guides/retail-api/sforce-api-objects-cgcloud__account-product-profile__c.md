---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2440530136fdbdfbe2951bb04277728dbc074c601105b2e9e508b681f69d1ac4
title: cgcloud__Account_Product_Profile__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__account-product-profile__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-product-profile__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b65a893b06afc20578d363ba3d7eead0c3d5670e0114e835c69ff670bafa8ad8
products:
  - Consumer Goods
---

# cgcloud__Account_Product_Profile__c

This object stores statistical profiles that indicate the distribution of weekly data between a customer and category. This object is available in API version 54.0 and later.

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
-   **Description**: Reference to a customer.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account__r
-   **Relationship Type**: Master-detail
-   **Refers To**: Account (the master object)

### cgcloud__Check_is_Product_Unique__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Helper field (not in the UI): used to check that there's a maximum of one account product profile for an Account-Product2 combination.

### cgcloud__Friday_Percentage__c

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Utilized share value for Fridays.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Friday__c / cgcloud__Total__c
    ```


### cgcloud__Friday__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Input value for the share that's valid for Fridays.

### cgcloud__Monday_Percentage__c

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Utilized share value for Mondays.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Monday__c / cgcloud__Total__c
    ```


### cgcloud__Monday__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Input value for the share that's valid for Mondays.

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
-   **Description**: Link to the detail page of the Week Day Distribution Profile.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    (HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top"))
    ```


### cgcloud__Sales_Org__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Sales organization to which the weekday distribution profile belongs.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Account__r.cgcloud__Sales_Org__c
    ```


### cgcloud__Saturday_Percentage__c

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Utilized share value for Saturdays.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Saturday__c / cgcloud__Total__c
    ```


### cgcloud__Saturday__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Input value for the share that's valid for Saturdays.

### cgcloud__Sunday_Percentage__c

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Utilized share value for Sundays.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Sunday__c / cgcloud__Total__c
    ```


### cgcloud__Sunday__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Input value for the share that's valid for Sundays.

### cgcloud__Thursday_Percentage__c

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Utilized share value for Thursdays.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Thursday__c / cgcloud__Total__c
    ```


### cgcloud__Thursday__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Input value for the share that's valid for Thursdays.

### cgcloud__Total__c

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Sum of all the input weekday values in the current profile.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Monday__c + cgcloud__Tuesday__c + cgcloud__Wednesday__c + cgcloud__Thursday__c + cgcloud__Friday__c +
    cgcloud__Saturday__c + cgcloud__Sunday__c
    ```


### cgcloud__Tuesday_Percentage__c

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Utilized share value for Tuesdays.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Tuesday__c / cgcloud__Total__c
    ```


### cgcloud__Tuesday__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Input value for the share that's valid for Tuesdays.

### cgcloud__Wednesday_Percentage__c

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Utilized share value for Wednesdays.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Wednesday__c / cgcloud__Total__c
    ```


### cgcloud__Wednesday__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Input value for the share that's valid for Wednesdays.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Account_Product_Profile__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Account_Product_Profile__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Account_Product_Profile__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Account_Product_Profile__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Account_Product_Profile__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

