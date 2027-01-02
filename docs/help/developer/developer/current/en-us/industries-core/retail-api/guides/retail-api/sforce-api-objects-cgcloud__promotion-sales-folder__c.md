---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34b0561bc133d6b70df5f1021054c015be9d1eb0af3cf57e87ff913a7a24604b
title: cgcloud__Promotion_Sales_Folder__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__promotion-sales-folder__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-sales-folder__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58db74e283ce70e515048d1c173e070a7495c7cd8ed19e722dce8bf0174ee0be
products:
  - Consumer Goods
---

# cgcloud__Promotion_Sales_Folder__c

Junction object between Promotion and Sales folder. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Promotion_Anchor__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Displays the anchor that's used in the promotion.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    IF(ISPICKVAL(cgcloud__Promotion__r.cgcloud__Promotion_Template__r.cgcloud__Anchor_Type__c,'Customer'),cgcloud__Promotion__r
    .cgcloud__Anchor_Account__r.Name,IF(ISPICKVAL(cgcloud__Promotion__r.cgcloud__Promotion_Template__r.cgcloud__Anchor_Type__c,
    'CustomerSet'), cgcloud__Promotion__r.cgcloud__Anchor_Account_Set__r.cgcloud__Description__c, ''))
    ```


### cgcloud__Promotion_Date_From__c

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: References to the promotion from date.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Promotion__r.cgcloud__Date_From__c
    ```


### cgcloud__Promotion_Date_Thru__c

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: References to the promotion thru date.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Promotion__r.cgcloud__Date_Thru__c
    ```


### cgcloud__Promotion_Phase__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: References to the promotion phase.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    TEXT(cgcloud__Promotion__r.cgcloud__Phase__c)
    ```


### cgcloud__Promotion_Slogan__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: References to the promotion slogan.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK('/' & cgcloud__Promotion__c, cgcloud__Promotion__r.cgcloud__Slogan__c, '_top')
    ```


### cgcloud__Promotion_Template__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: References to the promotion template.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK('/' & cgcloud__Promotion__r.cgcloud__Promotion_Template__c,
    cgcloud__Promotion__r.cgcloud__Promotion_Template__r.Name, '_top')
    ```


### cgcloud__Promotion__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the promotion.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Promotion__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Promotion__c (the master object)

### cgcloud__Sales_Folder_Description__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: References to the sales folder description.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Sales_Folder__r.cgcloud__Description__c
    ```


### cgcloud__Sales_Folder_Valid_From__c

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: References to the sales folder valid from date.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Sales_Folder__r.cgcloud__Valid_From__c
    ```


### cgcloud__Sales_Folder_Valid_Thru__c

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: References to the sales folder valid thru date.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Sales_Folder__r.cgcloud__Valid_Thru__c
    ```


### cgcloud__Sales_Folder__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the sales folder.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Sales_Folder__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Sales_Folder__c (the detail object)

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Promotion_Sales_Folder__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Promotion_Sales_Folder__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Promotion_Sales_Folder__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Promotion_Sales_Folder__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Promotion_Sales_Folder__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

