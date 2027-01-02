---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b650cf4e4a26c3ee631f1abbe0f46ccb8257be465a7c22b57a328a04f6bde912
title: cgcloud__Job_List__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__job-list__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__job-list__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a03b98d2f19f8b13ae096a705b304ff31fe506010ee33d93d9c6a4c0351b5ca
products:
  - Consumer Goods
---

# cgcloud__Job_List__c

Stores the job lists that are generated from non-standard job definition lists. This object is available in API version 54.0 and later.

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

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### cgcloud__Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the customer.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### cgcloud__Description_JDL__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Description of the job definition list.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Job_Definition_List__r.cgcloud__Description__c
    ```


### cgcloud__Done__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Status of the job list.
-   **Default value**: `0`
-   **Possible values**:

    -   `0`—Not Done
    -   `1`—Done
    -   `2`—Canceled

### cgcloud__Job_Definition_List__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the activity.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Job_Definition_List__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Job_Definition_List__c

### cgcloud__Manager__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the manager.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Manager__r
-   **Relationship Type**: Lookup
-   **Refers To**: User

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Replaces Name by Hyperlink View.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Valid_From__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date from which the entry is valid.

### cgcloud__Valid_Thru__c

-   **Type**: date
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date until which the entry is valid.

### cgcloud__Visit_Date__c

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Visit of the call to which the job list is magnetized.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Visit__r.cgcloud__Start_Date__c
    ```


### cgcloud__Visit_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Visit template that's assigned to the activity.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Visit_Template__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Visit_Template__c

### cgcloud__Visit__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Visit to which the job list is magnetized.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Visit__r
-   **Relationship Type**: Lookup
-   **Refers To**: Visit

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Job_List__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Job_List__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Job_List__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Job_List__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Job_List__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

