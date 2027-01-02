---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e254f0b369fccd24a6281042ef85e89fa6e51499298df5e6de351c64db563a4
title: cgcloud__Trip_List_Account__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__trip-list-account__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__trip-list-account__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9575ab91ada4dd5cb0c4a26581a38fab1816ab1adcb33ba5fd3ec5a00bfd523c
products:
  - Consumer Goods
---

# cgcloud__Trip_List_Account__c

The object stores the association between a trip list and a customer. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastActivityDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The date when a User last did something related to the record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the customer.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### cgcloud__City__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Customer's city.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Account__r.ShippingCity
    ```


### cgcloud__Day__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Day of the week on which the call is to be scheduled.
-   **Default value**: `0`
-   **Possible values**:

    -   `0`—No Day
    -   `1`—Monday
    -   `2`—Tuesday
    -   `3`—Wednesday
    -   `4`—Thursday
    -   `5`—Friday
    -   `6`—Saturday
    -   `7`—Sunday

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of the trip list customer record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/"&Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Sort__c

-   **Type**: double
-   **Properties**: Create, Defaulted on create, Filter, Sort, Update
-   **Description**: Specifies the position of the customer in the trip list.

### cgcloud__Street__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Customer's street.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Account__r.ShippingStreet
    ```


### cgcloud__Trip_List__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the trip list.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Trip_List__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Trip_List__c (the master object)

### cgcloud__Valid_From__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Date on the entry from which the trip list is valid.

### cgcloud__Valid_Thru__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Date on the entry until which the trip list is valid.

## Associated Objects

### Associated Objects

This object contains these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Trip_List_Account__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Trip_List_Account__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Trip_List_Account__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Trip_List_Account__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Trip_List_Account__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

