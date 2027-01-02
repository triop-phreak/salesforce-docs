---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: deb96623ff9ac8d0cf04eef92e58e63a767f64626f323affa65f5e8ea93684f5
title: cgc_sync__Sync_Remote_Request__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgc-sync-r1__sync-remote-request__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-remote-request__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef896163b04067996356791d6f8dd9db6dac3edd538c314f935ccf6bea77eee5
products:
  - Consumer Goods
---

# cgc_sync__Sync_Remote_Request__c

Stores requests to trigger technical activities on the mobile app. For example, data resupply and clean-up upload queue. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identifier of the remote request.

### cgc_sync__App_Installation__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Relationship field to app installation.

    This is a relationship field.

-   **Relationship Name**: cgc_sync__App_Installation__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgc_sync__Sync_Mobile_App_Installation__c (the master object)

### cgc_sync__Is_Processed__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the remote request is processed by the mobile device (`true`) or not (`false`).
-   **Default value**: `false`

### cgc_sync__Processed_At__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Timestamp when the remote request was processed by the mobile device.

### cgc_sync__Request_Data__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Requested data or log collected from the mobile device.

### cgc_sync__Request_Name__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the remote request.
-   **Possible values**:

    -   `CLEAN_FAILURE_QUEUE`—Clear Upload Failures
    -   `REQUEST_DB_CONTENT`—Request Data
    -   `REQUEST_STATS`—Request Statistics
    -   `RESET_STATS`—Reset API Stats
    -   `RESUPPLY`—Resupply
    -   `TECH_PANEL`—Activate Debug Window
    -   `TRACE_MODE`—Activate Trace Mode
    -   `UPLOAD_LOG_DUMP`—Request Logs

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, the version details are available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgc_sync__Sync_Remote_Request__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgc_sync__Sync_Remote_Request__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgc_sync__Sync_Remote_Request__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgc_sync__Sync_Remote_Request__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

