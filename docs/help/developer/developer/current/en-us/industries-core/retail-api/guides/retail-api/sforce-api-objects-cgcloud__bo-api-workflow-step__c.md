---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7033c26c89c4833ff6ffb08973789949fd1b796d5593a3ae8e44c06544df73da
title: cgcloud__BO_API_Workflow_Step__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__bo-api-workflow-step__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__bo-api-workflow-step__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fab8f058651626d3a9561399626e79165b2f5f89197e459814da5bffe607226
products:
  - Consumer Goods
---

# cgcloud__BO_API_Workflow_Step__c

This table stores the definitions of the workflow step. This object is available in API version 54.0 and later.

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

### cgcloud__Classname__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Callable class that implements the Workflow Step.

### cgcloud__Description__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: High-level description of the Workflow Step features.

### cgcloud__Entity__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Input or output .json file that this step targets.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Entity__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__BO_API_Entity__c (Master object)

### cgcloud__Method__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Method that's to be passed to the Workflow Step.

### cgcloud__Sales_Org__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Describes the sales organization to which the business object API workflow step applies.
-   **Possible values**:

    -   `0000`
    -   `0001`
    -   `0002`
    -   `0003`

### cgcloud__Unique_Key__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Field stores schema constraints. This is a technical field that the workflow updates.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__BO_API_Workflow_Step__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__BO_API_Workflow_Step__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__BO_API_Workflow_Step__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__BO_API_Workflow_Step__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__BO_API_Workflow_Step__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

