---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6e8f9c916d7d0a291042ce2413b003028da10bec29f32c2c5cfb64252a12d05
title: cgcloud__Org_Unit_Hierarchy__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__org-unit-hierarchy__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__org-unit-hierarchy__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34b713084b9c0a992fe0234796284e9ac55a549787a6f16152b931da299b4c27
products:
  - Consumer Goods
---

# cgcloud__Org_Unit_Hierarchy__c

Stores the details of the relationship between two org units. It's typically used for the sales org unit hierarchy. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Child_Org_Level__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Child Org Level.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    TEXT(cgcloud__Child_Org_Unit__r.cgcloud__Org_Level__c)
    ```


### cgcloud__Child_Org_Type__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Child Org Type.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    TEXT(cgcloud__Child_Org_Unit__r.cgcloud__Org_Type__c)
    ```


### cgcloud__Child_Org_Unit__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to a child org unit in an org unit hierarchy.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Child_Org_Unit__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Org_Unit__c (the master object)

### cgcloud__Description__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Description based on the user specific language.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Parent_Org_Unit__r.cgcloud__Description__c
    ```


### cgcloud__Parent_Org_Level__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Parent Org Level.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    TEXT(cgcloud__Parent_Org_Unit__r.cgcloud__Org_Level__c)
    ```


### cgcloud__Parent_Org_Type__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Parent Org Type.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    TEXT(cgcloud__Parent_Org_Unit__r.cgcloud__Org_Type__c)
    ```


### cgcloud__Parent_Org_Unit__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the parent org unit in an org unit hierachy.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Parent_Org_Unit__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Org_Unit__c

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Hyperlink to the detail page of the record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Valid_From__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Date from which the entry is valid.

### cgcloud__Valid_Thru__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Date until which the entry is valid.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Org_Unit_Hierarchy__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Org_Unit_Hierarchy__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Org_Unit_Hierarchy__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Org_Unit_Hierarchy__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Org_Unit_Hierarchy__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

