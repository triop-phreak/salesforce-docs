---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65a8bd6f8217b789bf2e82a6d5b4c81b551de0107a52ab58a09653129300d872
title: cgcloud__Workflow_State_Transition__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__workflow-state-transition__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__workflow-state-transition__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43f6712f7541bcc62e241312cf4b68351c76e346d5fe11d2933cd65c6c9a8591
products:
  - Consumer Goods
---

# cgcloud__Workflow_State_Transition__c

Stores the details of the workflow state transition. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Unique identification of the record.

### cgcloud__Event__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Event that triggers the state transition. For example, Save or Delete.

### cgcloud__From_Initial_Stage__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: From initial stage value.
-   **Default value**: `false`

### cgcloud__From_Status__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the state that's valid before the state transition.
-   **Possible values**:

    -   `Active`
    -   `Approved`
    -   `Cancelled`
    -   `Check`
    -   `Closed`
    -   `Committed`
    -   `Correction`
    -   `ForApproval`
    -   `Frozen`
    -   `HoldBack`
    -   `Planning`
    -   `Ready`
    -   `Rejected`
    -   `Released`
    -   `SendFax`
    -   `WorkCompleted`
    -   `final`
    -   `initial`
    -   `normal`

### cgcloud__To_Status__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the state that's valid after the state transition.
-   **Possible values**:

    -   `Active`
    -   `Approved`
    -   `Cancelled`
    -   `Check`
    -   `Closed`
    -   `Committed`
    -   `Correction`
    -   `ForApproval`
    -   `Frozen`
    -   `HoldBack`
    -   `Planning`
    -   `Ready`
    -   `Rejected`
    -   `Released`
    -   `SendFax`
    -   `WorkCompleted`
    -   `final`
    -   `initial`
    -   `normal`

### cgcloud__Workflow__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the workflow.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Workflow__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Workflow__c (Master object)

## Associated Objects

### Associated Objects

This object contains these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Workflow_State_Transition__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Workflow_State_Transition__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Workflow_State_Transition__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Workflow_State_Transition__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Workflow_State_Transition__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

