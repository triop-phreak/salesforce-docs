---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f51a194f735f8d800d82bf5892fb5dfe8725a0f1df32e8e7576d2e1d0cecd0ed
title: cgcloud__Batch_Run_Status_Detail__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__batch-run-status-detail__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__batch-run-status-detail__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e0ee67a0f06b950dbaff1f6909efdfa9c9d1b380ab2bde3434589018275c8d5
products:
  - Consumer Goods
---

# cgcloud__Batch_Run_Status_Detail__c

Collects further batch monitoring details. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of this record.

### cgcloud__Batch_Run_Status__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the main Batch Monitoring record.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Batch_Run_Status__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Batch_Run_Status__c (the master object)

### cgcloud__Detail_Type__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Type of the detail record.
-   **Possible values**:

    -   `Error`
    -   `KPI`
    -   `Progress`

### cgcloud__Entry_Date__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Time stamp of the API call that created this entry.

### cgcloud__Error_Value__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Error summary that contains information about the issue that a batch process encountered.

### cgcloud__KPI_Value__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Summary that contains relevant KPIs of the batch process execution.

### cgcloud__Progress_Value__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Value that indicates the progress of the batch process.

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Links to the detail record page.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Batch_Run_Status_Detail__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Batch_Run_Status_Detail__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Batch_Run_Status_Detail__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Batch_Run_Status_Detail__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Batch_Run_Status_Detail__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

