---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc2a40b5caba5a9001deb1558a0c8a4f48bc5dcfde8e70cc095aae5a6919e5b3
title: cgcloud__Promotion_Push_Status__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__promotion-push-status__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-push-status__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 280ca59ffd3a8785f7831c2ccc4b411aaae09a1a9c6d7de23d5f838af593df56
products:
  - Consumer Goods
---

# cgcloud__Promotion_Push_Status__c

Contains for each push process an entry that contains the status and statistics for the push. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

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

### cgcloud__Calculation_End_Time__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Time at which the parent promotion calculation chain ended for this promotion.

### cgcloud__Children_Calculation_End_Time__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Time at which the Children Calculation Job ended for this parent promotion.

### cgcloud__Distribution_End_Time__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Time at which the distribution job ended for this parent promotion.

### cgcloud__Entry_Time__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Time at which the push is scheduled.

### cgcloud__Error_Ocurred__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Flag that indicates whether an error occurred within the chain.
-   **Default value**: `false`

### cgcloud__Metric_Preparation_End_Time__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Time at which the prepare metric job ended for this parent promotion.

### cgcloud__Nr_Of_Child_Promotions__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Number of child promotions that are considered in this push process.

### cgcloud__Parent_Calculation_End_Time__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Time at which the Parent Calculation Job ended for this parent promotion.

### cgcloud__Parent_Promotion__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to Promotion.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Parent_Promotion__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Promotion__c

### cgcloud__Status__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Status of the promotion push process.
-   **Possible values**:

    -   Initial: Scheduled to run.
    -   Syncing: Syncing field values from the parent promotion to child promotions.
    -   Calculating: Scheduled for calculation.
    -   InProgress: Calculation is in progress.
    -   Done: Completed successfully.
    -   Error: Completed with errors.

### cgcloud__Sync_End_Time__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Time at which the Synchronisation from parent to child promotions ended.

### cgcloud__Transaction_Id__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Transaction ID under which the push was run.

### cgcloud__Upload_Kpis_End_Time__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Time at which the Upload KPI Job is ended for this parent promotion.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Promotion_Push_Status__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Promotion_Push_Status__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Promotion_Push_Status__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Promotion_Push_Status__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Promotion_Push_Status__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

