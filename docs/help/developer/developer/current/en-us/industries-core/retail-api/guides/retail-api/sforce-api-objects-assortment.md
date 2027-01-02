---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a50ad833a2f7c49cd23cc3cfff5c0d5c6ff7754d66e8cef35a83fd35a55e0232
title: Assortment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-assortment.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-assortment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e1b844e6868afbd00e2d9bf9f72434eb4207c9bfdf1e0d6caa1008097940735
products:
  - Consumer Goods
---

# Assortment

Represents a list of products that are eligible for sale in a store. This object is available in API version 47.0 and later.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: User-defined description of an assortment of products.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: User-defined name of an assortment of products.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the assortment owner.

### cgcloud__Description_Language_1__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of language 1. This field is available in API version 55.0 and later.

### cgcloud__Description_Language_2__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of language 2. This field is available in API version 55.0 and later.

### cgcloud__Description_Language_3__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of language 3. This field is available in API version 55.0 and later.

### cgcloud__Description_Language_4__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of language 4. This field is available in API version 55.0 and later.

### cgcloud__Description__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Description based on the user specific language.

    This field is a calculated field.

-   **Formula**:

    
    ```nolang
    CASE($User.cgcloud__Language_Postfix__c,
    "Language1", cgcloud__Description_Language_1__c,
    "Language2", BLANKVALUE(cgcloud__Description_Language_2__c,cgcloud__Description_Language_1__c),
    "Language3", BLANKVALUE(cgcloud__Description_Language_3__c,cgcloud__Description_Language_1__c),
    "Language4", BLANKVALUE(cgcloud__Description_Language_4__c,cgcloud__Description_Language_1__c),
    cgcloud__Description_Language_1__c)
    
    ```


### cgcloud__Distribution__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: This field is not used in Consumer Goods Cloud.

### cgcloud__Facings__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: This field is not used in Consumer Goods Cloud.

### cgcloud__Listing_Module__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Value of the Listing Module. This field is available in API version 55.0 and later.
-   **Default value**: `Base Module`
-   **Possible values**:

    -   `Base Module`

### cgcloud__Obligatory__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Denotes whether this is a closed listing. Used by the system.

    This field is available in API version 55.0 and later.

-   **Default value**: `false`

### cgcloud__Price_Survey__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: This field is not used in Consumer Goods Cloud.

### cgcloud__Product_Assortment_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: References to the name of product assortment template. This field is available in API version 55.0 and later.

    This field is a relationship field.

-   **Relationship Name**: cgcloud__Product_Assortment_Template__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Product_Assortment_Template__c

### cgcloud__Sales_Org__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Describes the sales org which the product assortment belongs to. This field is available in API version 55.0 and later.

    This field is a calculated field.

-   **Formula**:

    
    ```nolang
    TEXT(cgcloud__Product_Assortment_Template__r.cgcloud__Sales_Org__c)
    ```


### cgcloud__Sync_Pending__c

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Flagged to be relevant for this sync process. This field is available in API version 55.0 and later.

    This field is a calculated field.

-   **Formula**:

    
    ```nolang
    IF( cgcloud__Version__c <>  cgcloud__Version_Off_Platform_APL__c ,
    cgcloud__Product_Assortment_Template__r.cgcloud__Consider_For_APL_Generation__c, false )
    ```


### cgcloud__Valid_From__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: The starting date of the valid period for the Assortment. This field is available in API version 55.0 and later.

### cgcloud__Valid_Thru__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: The end date of the valid period for the Assortment. This field is available in API version 55.0 and later.

### cgcloud__Version_Off_Platform_APL__c

-   **Type**: double
-   **Properties**: Create, Defaulted on create, Filter, Nillable, Sort, Update
-   **Description**: Stores the off platform version number of Account product list. This field is available in API version 55.0 and later.

### cgcloud__Version__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Stores the version number of Authorization list. This field is available in API version 55.0 and later.

## Associated Objects

This object has the following associated objects. Unless noted, they’re available in the same API version as this object.

-   **[AssortmentFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed are available for the object.
-   **[AssortmentHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the object.
-   **[AssortmentShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

