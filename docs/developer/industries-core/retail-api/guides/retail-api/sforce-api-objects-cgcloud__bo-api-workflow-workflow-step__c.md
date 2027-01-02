---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab06813865b86403502272ea5186a074085531bc7231d2b063cbfd20846b71e3
title: cgcloud__BO_API_Workflow_Workflow_Step__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__bo-api-workflow-workflow-step__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__bo-api-workflow-workflow-step__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08cc8ddd655c173823827bd3f42f62c5ac413361b6cb91f0c45094b1e5bec5bf
products:
  - Consumer Goods
---

# cgcloud__BO_API_Workflow_Workflow_Step__c

This table stores the junction object to identify the workflow steps that apply for each workflow. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of this record.

### cgcloud__BO_API_Workflow_Step__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the business object API workflow step.

    This is a relationship field.

-   **Relationship Name**: cgcloud__BO_API_Workflow_Step__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__BO_API_Workflow_Step__c (Detail object)

### cgcloud__BO_API_Workflow__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the business object API workflow.

    This is a relationship field.

-   **Relationship Name**: cgcloud__BO_API_Workflow__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__BO_API_Workflow__c (Master object)

### cgcloud__Enabled__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Determines whether the Step is enabled to be applied.
-   **Default value**: `true`

### cgcloud__Sort__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Defines the order in which the Step is to be applied. Steps are run in ascending order.

### cgcloud__Unique_Key__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Stores schema constraints. This is a technical field that the workflow updates.

### cgcloud__Unique_Sort__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Technical field that the workflow updates.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__BO_API_Workflow_Workflow_Step__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__BO_API_Workflow_Workflow_Step__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__BO_API_Workflow_Workflow_Step__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__BO_API_Workflow_Workflow_Step__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__BO_API_Workflow_Workflow_Step__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

