---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f061a073e6eea7b04ca37533e5ccabe7660bf8200c7a8cb46ca7f0bde9fa162c
title: cgcloud__Product_Assortment_Template__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__product-assortment-template__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__product-assortment-template__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4cd6edb05edfb7753ce742de79ca2ed62821c1f05f59737b0efa448d1e7ca545
products:
  - Consumer Goods
---

# cgcloud__Product_Assortment_Template__c

Template for product assortments. Controls the behavior of the instances of this template. For example, if a business partner is to be specified (AccountMultiplicity). This table is dependent on the sales organization. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Unique identification of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### RecordTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**:

    This is a relationship field.

-   **Relationship Name**: RecordType
-   **Relationship Type**: Lookup
-   **Refers To**: RecordType

### cgcloud__Account_Multiplicity__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Indicates the number of business partners that can be assigned to an assortment of this template.
-   **Possible values**:

    -   `0`—No
    -   `1`—Exactly One
    -   `m`—One or More
    -   `n`—Zero or More

### cgcloud__Active__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Boolean to identify whether the Product Assortment template is active.
-   **Default value**: `true`

### cgcloud__Consider_For_APL_Generation__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Determines the Product Assortment to be considered in the Account Product list.
-   **Default value**: `false`

### cgcloud__Description_Language_1__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the description of language 1.

### cgcloud__Description_Language_2__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the description of language 2.

### cgcloud__Description_Language_3__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the description of language 3.

### cgcloud__Description_Language_4__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the description of language 4.

### cgcloud__Description__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Description based on the user-specified language.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    CASE($User.cgcloud__Language_Postfix__c,
    "Language1", cgcloud__Description_Language_1__c,
    "Language2", BLANKVALUE(cgcloud__Description_Language_2__c,cgcloud__Description_Language_1__c),
    "Language3", BLANKVALUE(cgcloud__Description_Language_3__c,cgcloud__Description_Language_1__c),
    "Language4", BLANKVALUE(cgcloud__Description_Language_4__c,cgcloud__Description_Language_1__c),
    cgcloud__Description_Language_1__c)
    
    ```


### cgcloud__Product_Level__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Describes the product level.
-   **Possible values**:

    -   `Brand`
    -   `Category`
    -   `Flavor`—Sub Brand
    -   `Package`—Product Price Group
    -   `Product`
    -   `SubCategory`—Sub Category

### cgcloud__Sales_Org__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Describes the sales org to which the product assortment template belongs.
-   **Possible values**:

    -   `0000`
    -   `0001`
    -   `0002`
    -   `0003`

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Product_Assortment_Template__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Product_Assortment_Template__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Product_Assortment_Template__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Product_Assortment_Template__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Product_Assortment_Template__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

