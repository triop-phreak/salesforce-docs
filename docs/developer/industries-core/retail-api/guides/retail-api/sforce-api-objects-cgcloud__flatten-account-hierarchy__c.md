---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 477312d7aeac0e2dff522ca5b056cf1173b7c218ac8b05661ad975df169289a6
title: cgcloud__Flatten_Account_Hierarchy__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__flatten-account-hierarchy__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__flatten-account-hierarchy__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 579ffc6bf3044552fece15a6c1e2720e486748575c75c8b61a7b5258878df50b
products:
  - Consumer Goods
---

# cgcloud__Flatten_Account_Hierarchy__c

This object stores node hierarchy information for the Customer Segmentation functionality. This object is available in API version 54.0 and later.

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
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Account_Level_01__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Account level hierarchy.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account_Level_01__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### cgcloud__Account_Level_02__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Account level hierarchy.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account_Level_02__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### cgcloud__Account_Level_03__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Account level hierarchy.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account_Level_03__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### cgcloud__Account_Level_04__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Account level hierarchy.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account_Level_04__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### cgcloud__Account_Level_05__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Account level hierarchy.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account_Level_05__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### cgcloud__Account_Level_06__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Account level hierarchy.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account_Level_06__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### cgcloud__Account_Level_07__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Account level hierarchy.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account_Level_07__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### cgcloud__Account_Level_08__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Account level hierarchy.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account_Level_08__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### cgcloud__Account_Level_09__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Account level hierarchy.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account_Level_09__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### cgcloud__Account_Level_10__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Account level hierarchy.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account_Level_10__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### cgcloud__Account_Level_11__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Account level hierarchy.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account_Level_11__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### cgcloud__Account_Level_12__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Account level hierarchy.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account_Level_12__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### cgcloud__Account_Level_13__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Account level hierarchy.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account_Level_13__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### cgcloud__Account_Level_14__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Account level hierarchy.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account_Level_14__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### cgcloud__Account_Level_15__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Account level hierarchy.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account_Level_15__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### cgcloud__Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the Account of the hierarchy node.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account__r
-   **Relationship Type**: Master-detail
-   **Refers To**: Account (the master object)

### cgcloud__Node_Level__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Reference to the level of the node in the hierarchy.

### cgcloud__Result_Level__c

-   **Type**: multipicklist
-   **Properties**: Create, Defaulted on create, Filter, Nillable, Restricted picklist, Update
-   **Description**: Defines the level from which to retrieve customers.
-   **Default value**: `Store`
-   **Possible values**:

    -   `Store`
    -   `Trade Org`

### cgcloud__UpsertID__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Unique ID to upsert records from CGCloud Processing Service.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Flatten_Account_Hierarchy__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Flatten_Account_Hierarchy__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Flatten_Account_Hierarchy__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Flatten_Account_Hierarchy__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Flatten_Account_Hierarchy__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

