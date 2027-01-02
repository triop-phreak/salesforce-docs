---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4356c5d106233c77fcce1b4b7f191370f0f801c6ecb99730391ebfc0f8ee2f5
title: cgcloud__CP_Key_Type__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__cp-key-type__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__cp-key-type__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8248899d95ed591f0c7f9e0c3c96ee7791ff6b5a057da5b82f532b00c7cbc7d
products:
  - Consumer Goods
---

# cgcloud__CP_Key_Type__c

The key type object is used in the complex pricing search strategy. This object is available in API version 54.0 and later.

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

### cgcloud__Consider_Account_Hierarchy__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether the condition is to be searched only in the trade org hierarchy of the orderer.
-   **Default value**: `false`

### cgcloud__Consider_Account_Set__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether the business partner set is to be used as a key for condition finding.
-   **Default value**: `false`

### cgcloud__Consider_Account__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether the business partner to be be used as a key for condition finding.
-   **Default value**: `false`

### cgcloud__Consider_Product_Hierarchy__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether the condition is to be searched only in the product hierarchy.
-   **Default value**: `false`

### cgcloud__Consider_Product_Set__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether the product set is to be used as a key for condition finding.
-   **Default value**: `false`

### cgcloud__Consider_Promotion_Rewards__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether the reward is to be used as a key for condition finding.
-   **Default value**: `false`

### cgcloud__Consider_Promotion__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether a valid promotion is to be used as a key for condition finding.
-   **Default value**: `false`

### cgcloud__Consider_Sales_Org__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether the sales org is to be used as a key for condition finding.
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


### cgcloud__Distribution_Category__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the distribution category that's used to replicate the current key type.
-   **Possible values**:

    -   `Customer`
    -   `To All`

### cgcloud__Key_10__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the mapping of key 10 with the attribute of an object.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Key_10__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__CP_Key_Attribute__c

### cgcloud__Key_1__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the mapping of key 1 with the attribute of an object.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Key_1__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__CP_Key_Attribute__c

### cgcloud__Key_2__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the mapping of key 2 with the attribute of an object.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Key_2__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__CP_Key_Attribute__c

### cgcloud__Key_3__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the mapping of key 3 with the attribute of an object.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Key_3__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__CP_Key_Attribute__c

### cgcloud__Key_4__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the mapping of key 4 with the attribute of an object.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Key_4__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__CP_Key_Attribute__c

### cgcloud__Key_5__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the mapping of key 5 with the attribute of an object.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Key_5__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__CP_Key_Attribute__c

### cgcloud__Key_6__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the mapping of key 6 with the attribute of an object.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Key_6__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__CP_Key_Attribute__c

### cgcloud__Key_7__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the mapping of key 7 with the attribute of an object.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Key_7__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__CP_Key_Attribute__c

### cgcloud__Key_8__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the mapping of key 8 with the attribute of an object.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Key_8__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__CP_Key_Attribute__c

### cgcloud__Key_9__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the mapping of key 9 with the attribute of an object.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Key_9__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__CP_Key_Attribute__c

### cgcloud__Product_Hierarchy_Only__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether the condition is to be searched only in the product hierarchy.
-   **Default value**: `false`

### cgcloud__Replication_Key__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Defines the part of the merged key that's used to replicate the condition record.
-   **Default value**: `NoReplKey`
-   **Possible values**:

    -   `CustHier`—Customer Hierarchy
    -   `CustSet`—Customer Set
    -   `Customer`
    -   `Key1`—Key 1
    -   `Key10`—Key 10
    -   `Key2`—Key 2
    -   `Key3`—Key 3
    -   `Key4`—Key 4
    -   `Key5`—Key 5
    -   `Key6`—Key 6
    -   `Key7`—Key 7
    -   `Key8`—Key 8
    -   `Key9`—Key 9
    -   `NoReplKey`—No Replication Key
    -   `ProdHier`—Product Hierarchy
    -   `ProdSet`—Product Set
    -   `Product`

### cgcloud__Sales_Org__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Describes the sales organization to which the key type belongs.
-   **Possible values**:

    -   `0000`
    -   `0001`
    -   `0002`
    -   `0003`

### cgcloud__Sort__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Controls the position of condition key types in overviews.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__CP_Key_Type__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__CP_Key_Type__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__CP_Key_Type__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__CP_Key_Type__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__CP_Key_Type__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

