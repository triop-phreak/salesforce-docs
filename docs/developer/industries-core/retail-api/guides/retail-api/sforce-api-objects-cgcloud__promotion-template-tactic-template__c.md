---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74a263ebcc2f87721498eaa356b9fe6215c316b3964c634a0904709d5fbdc69b
title: cgcloud__Promotion_Template_Tactic_Template__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__promotion-template-tactic-template__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-template-tactic-template__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02b115f06dbd74e443c9e9b6ccde12a599a78d0c79a2777060700878aa43b127
products:
  - Consumer Goods
---

# cgcloud__Promotion_Template_Tactic_Template__c

Junction Object between Promotion Templates and Tactic Templates. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### cgcloud__Is_Transfer_Relevant__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Identifies if the tactic template is eligible for transfer.Possible values are

    -   `No`
    -   `Yes`

### cgcloud__Promotion_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Link to the Promotion Template.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Promotion_Template__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Promotion_Template__c (the master object)

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of the Promotion Template Tactic Template.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Sort__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Determines the display order of the tactic template while adding a tactic to a promotion. By default, ‌tactic templates are shown in ascending order. Make sure that you enter a value that’s unique within the promotion template.

### cgcloud__Tactic_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the tactic template.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Tactic_Template__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Tactic_Template__c (the detail object)

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Promotion_Template_Tactic_Template__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Promotion_Template_Tactic_Template__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Promotion_Template_Tactic_Template__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[cgcloud__Promotion_Template_Tactic_Template__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Promotion_Template_Tactic_Template__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

