---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2febfbe8ad532d908d1d4da0f8b1fccb7c5c11cbf237dcc38441efa6ee46695
title: cgcloud__User_Document_Template_Activity__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__user-document-template-activity__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__user-document-template-activity__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 806a4ac1ff6b33c218781646ad30b44cb617802a0a4114b0f4cc28c938e00df7
products:
  - Consumer Goods
---

# cgcloud__User_Document_Template_Activity__c

Stores the details of the relationship between the daily report template and user activity. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Activity__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the activity.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Activity__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Visit_Template__c

### cgcloud__Max_Hours__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Maximal number of hours that's allowed for an activity.

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of the user document template activity record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Unique_Activity__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Technical field that verifies whether an activity is added only once to a daily report template.

### cgcloud__User_Document_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the user document template.

    This is a relationship field.

-   **Relationship Name**: cgcloud__User_Document_Template__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__User_Document_Template__c (the master object)

## Associated Objects

### Associated Objects

This object contains these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__User_Document_Template_Activity__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__User_Document_Template_Activity__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__User_Document_Template_Activity__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__User_Document_Template_Activity__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__User_Document_Template_Activity__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

