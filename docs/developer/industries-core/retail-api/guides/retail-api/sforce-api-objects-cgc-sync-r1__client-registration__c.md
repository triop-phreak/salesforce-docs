---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f01ccbd34a3e93680ecb1ab5aeadfd5ed510008197b334bb5cea130febfd1be
title: cgc_sync__Sync_Client_Registration__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgc-sync-r1__client-registration__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__client-registration__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b837b905700ddbcb7d7d42ffa9ac2e6657533501843ae9af8a4295bd08244922
products:
  - Consumer Goods
---

# cgc_sync__Sync_Client_Registration__c

Stores the details of the Consumer Goods Cloud offline mobile app device that a synchronization request to Salesforce is initiated from. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the sync client registry.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner who sets up the configuration.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### cgc_sync__Device_Id__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Unique identifier of the device that initiates a synchronization request.

### cgc_sync__Get_First_Sync_Request_Queue_Time__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Specifies the milliseconds of the first synchronization request to get a position in the sync queue.

### cgc_sync__Last_Queue_Status_Request_At__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Timestamp of the last synchronization request.

### cgc_sync__Sync_Action_Type__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Type of the last initiated synchronization process.
-   **Possible values**:

    -   `BACKGROUND_SYNC`—Background Sync
    -   `FSOD`
    -   `INITIAL_SYNC`—Initial Sync
    -   `ON_DEMAND_SYNC`—On Demand
    -   `REGULAR_SYNC`—Regular Sync

### cgc_sync__Sync_Client_Queue_Status__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Status of the synchronization request.
-   **Default value**: `DONE`
-   **Possible values**:

    -   `CANCELLED`—Cancelled
    -   `DONE`—Done
    -   `PROCESSING`—Processing
    -   `WAITING`—Waiting

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, the associated objects are available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgcloud_dev__Sync_Client_Registration__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud_dev__Sync_Client_Registration__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud_dev__Sync_Client_Registration__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[cgcloud_dev__Sync_Client_Registration__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud_dev__Sync_Client_Registration__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

