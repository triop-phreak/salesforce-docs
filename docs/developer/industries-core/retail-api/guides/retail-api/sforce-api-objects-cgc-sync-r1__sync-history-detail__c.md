---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f131f554b68d8d317a40d4e8847e989684e39f9d7f5dcaf44c43420af46e3ff
title: cgc_sync__Sync_History_Detail__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgc-sync-r1__sync-history-detail__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-history-detail__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 472f803a67de374548d01def9fc4f45bc88c4f8e81c681a554dac740951ec3fe
products:
  - Consumer Goods
---

# cgc_sync__Sync_History_Detail__c

Contains detailed information about all sync history records. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgc_sync__Api_Calls__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Number of API calls made during the synchronization process.

### cgc_sync__Duration__c

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Time taken to complete the synchronization process.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    ( cgc_sync__End_Date_Time__c -  cgc_sync__Start_Date_Time__c ) * 24*60*60
    ```


### cgc_sync__End_Date_Time__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Timestamp when the synchronization process is completed.

### cgc_sync__Processed_Records__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Number of records processed during the synchronization process.

### cgc_sync__Start_Date_Time__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Timestamp when the synchronization process started.

### cgc_sync__Sync_History__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Refers to the related sync history.

    This is a relationship field.

-   **Relationship Name**: cgc_sync__Sync_History__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgc_sync__Sync_History__c (the master object)

### cgc_sync__Sync_Step__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Sync step used when the sync history was uploaded.
-   **Possible values**:

    -   `Download`
    -   `Download_App_Content`
    -   `Download_Attachment`
    -   `Download_NFT`
    -   `Execute_FSOD`
    -   `Purging_Data`
    -   `Upload`

### cgc_sync__Sync_Success__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the sync completed successfully (`true`) or not (`false).`
-   **Default value**: `false`

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, the version details are available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgc_sync__Sync_History_Detail__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgc_sync__Sync_History_Detail__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgc_sync__Sync_History_Detail__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgc_sync__Sync_History_Detail__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

