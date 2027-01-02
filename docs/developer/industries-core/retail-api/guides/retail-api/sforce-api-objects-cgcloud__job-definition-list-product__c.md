---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a0a0e85100e9f81b417b7490ed4da3da3fa38cd91d67605a7f4a90757569608
title: cgcloud__Job_Definition_List_Product__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__job-definition-list-product__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__job-definition-list-product__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1cec2bfdd4e6d1a47654260b451201e4da1ca7ce95c8bc950441408821654ae
products:
  - Consumer Goods
---

# cgcloud__Job_Definition_List_Product__c

Stores the details of the relationship between the Job Definition List and Product related lists. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Composite_Key__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Contains concatenation of the Job Definition List and Product related records. The field is set by workflow. This field prevents a Product from being added twice to a Job Definition List.

### cgcloud__Excluded__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The product can be temporarily excluded from the product list.
-   **Default value**: `false`

### cgcloud__Job_Definition_List__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the activity.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Job_Definition_List__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Job_Definition_List__c (master object)

### cgcloud__Manually__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Added products are marked as Manually True. Products that are added via FSA are marked as Manually False.
-   **Default value**: `true`

### cgcloud__Product_Description__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Shows the description of the product.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Product__r.cgcloud__Description_1__c
    ```


### cgcloud__Product_Number__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Shows the number of the product.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Product__r.cgcloud__Consumer_Goods_Product_Code__c
    ```


### cgcloud__Product__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to a product.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Product__r
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Replaces Name by Hyperlink View.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Sales_Org__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Sales organization to which the product assignment of the activity (and the activity itself) belongs.
-   **Possible values**:

    -   `0000`
    -   `0001`
    -   `0002`
    -   `0003`

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Job_Definition_List_Product__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Job_Definition_List_Product__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Job_Definition_List_Product__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Job_Definition_List_Product__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Job_Definition_List_Product__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

