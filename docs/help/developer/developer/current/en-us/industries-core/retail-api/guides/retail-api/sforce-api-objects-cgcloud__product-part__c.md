---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e2babefab131ac3a9ed6ee7a2588ff3e5f6f421af09908cdc9975f1fddf8809
title: cgcloud__Product_Part__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__product-part__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__product-part__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87994ea90f7410a6da09e06efda6853245ab9892f0e8a61326aaaa1cf95f0664
products:
  - Consumer Goods
---

# cgcloud__Product_Part__c

Stores the details of the relationship between two products. Describes which and how many products (ChildPKey) are assembled into a parent product (ParentPKey). In comparison to a product assortment, the result is a real product. This relation is only used as information; it can't be used to define a set of products to be used in other applications. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### cgcloud__Brand__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Reference to the brand of the child product.

    This field is a calculated field.

    This field is available in API version 55.0 and later.

-   **Formula**:

    
    ```nolang
    cgcloud__Child_Product__r.cgcloud__Criterion_3_Product__r.Name
    ```


### cgcloud__Category__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Reference to the category of the child product.

    This field is a calculated field.

    This field is available in API version 55.0 and later.

-   **Formula**:

    
    ```nolang
    cgcloud__Child_Product__r.cgcloud__Criterion_1_Product__r.Name
    ```


### cgcloud__Child_Product__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the product that belongs to the bill of material referred by Parent ID.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Child_Product__r
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### cgcloud__ExternalId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The unique external id.

    This field is available in API version 55.0 and later.


### cgcloud__Pack_Size__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Reference to the Pack Size of the child product.

    This field is a calculated field.

    This field is available in API version 55.0 and later.

-   **Formula**:

    
    ```nolang
    TEXT(cgcloud__Child_Product__r.cgcloud__Pack_Size__c)
    ```


### cgcloud__Parent_Product__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the product that contains the product referred by Child ID.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Parent_Product__r
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### cgcloud__Quantity__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Describes how often the child product is included in the parent product.

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of the Product Part record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Sales_Org__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Reference to the sales org of the parent product.

    This field is a calculated field.

    This field is available in API version 55.0 and later.

-   **Formula**:

    
    ```nolang
    cgcloud__Parent_Product__r.cgcloud__Sales_Org__c
    ```


### cgcloud__Valid_From__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The entry is valid from this date onwards.

### cgcloud__Valid_Thru__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The entry is valid until this date.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Product_Part__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Product_Part__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Product_Part__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Product_Part__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Product_Part__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

