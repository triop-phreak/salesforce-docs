---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4df95e22a8ee4013e510ad0d15c4cf3f720cad8759f4c539b7ec34ee9c70d96
title: cgcloud__Route_Account__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__route-account__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__route-account__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e83ecff223ab277fe4036b2c0d6878697613806ff58bd230c489cf34f15cb5a1
products:
  - Consumer Goods
---

# cgcloud__Route_Account__c

Stores the details of the relationship between routes and customers. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the linked account.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### cgcloud__City__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Shipping city of the linked account

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Account__r.ShippingCity
    ```


### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the Detail page of the Route Customer record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Route__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the referenced route.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Route__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Route__c (the master object)

### cgcloud__Sequence__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Sequence or Order of the record that's used for sorting.

### cgcloud__Street__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Shipping street of the linked account.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Account__r.ShippingStreet
    ```


### cgcloud__Visit_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the referenced visit template.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Visit_Template__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Visit_Template__c

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Route_Account__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Route_Account__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Route_Account__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Route_Account__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Route_Account__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

