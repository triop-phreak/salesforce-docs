---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60d73e0636e0dca998c4aed78f5ccd59dc4bf322897f5c43e824ac243386e1c7
title: cgc_sync__Sync_Mobile_App_Log__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgc-sync-r1__sync-mobile-app-log__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-mobile-app-log__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ef66cab521e93c940516c3c92d2ca2181bc5b7930a68e7ac47e084a164c9bbf
products:
  - Consumer Goods
---

# cgc_sync__Sync_Mobile_App_Log__c

Stores the error messages and warnings that occurred in the mobile app. Such error messages and warnings are uploaded every time a user runs the upload to Salesforce action in the mobile app. This object is available in API version 53.0 and later.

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
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the mobile app log.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### cgc_sync__Details__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Link to the sync details record.

### cgc_sync__DeviceId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Unique identification of the client device that was used to submit the event.

### cgc_sync__Device_Model__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Model number of the device.

    **note:** This field is for internal use.


### cgc_sync__Device_OS_Version__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Version of the operating system on the mobile device.

### cgc_sync__Device_Platform__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Operating system of the mobile device, including Android, iOS, or web browser.

### cgc_sync__Event_Code__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Event error code.

### cgc_sync__Generated_At__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Stores the date and time when the event is generated.

### cgc_sync__Length_In_Millis__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Stores the time taken (in milliseconds) to generate the event.

### cgc_sync__Log_Level__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Level of the generated log.
-   **Possible values**:

    -   `1200`
    -   `1400`
    -   `500`
    -   `800`
    -   `900`

### cgc_sync__Message__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Error log message that's used as the error description.

### cgc_sync__Namespace__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Namespace used for the mobile app. Possible values:

    -   `FW UI`
    -   `FW ENGINE`
    -   `SYNC`

### cgc_sync__SubmittedBy__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: User who uploaded the log.

    This is a relationship field.

-   **Relationship Name**: cgc_sync__SubmittedBy__r
-   **Relationship Type**: Lookup
-   **Refers To**: User

### cgc_sync__Sync_Id__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the unique ID of the sync request.

### cgc_sync__Sync_Version__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: User who's logged in on the client while the record was submitted to the back end.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, the version details are available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgc_sync__Sync_Mobile_App_Log__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgc_sync__Sync_Mobile_App_Log__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgc_sync__Sync_Mobile_App_Log__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgc_sync__Sync_Mobile_App_Log__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

