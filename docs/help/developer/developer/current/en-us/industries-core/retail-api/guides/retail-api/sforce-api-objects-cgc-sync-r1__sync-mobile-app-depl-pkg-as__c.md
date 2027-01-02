---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e5ffd23f35ecfb5cb216345aae01b65429207573a18a871db8d036b19dfd8ef
title: cgc_sync__Sync_Mobile_App_Depl_Pkg_As__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgc-sync-r1__sync-mobile-app-depl-pkg-as__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-mobile-app-depl-pkg-as__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2ce204977e80902f9a0d26ed82723568566e19205aa296ecfe9dda8c36164d8
products:
  - Consumer Goods
---

# cgc_sync__Sync_Mobile_App_Depl_Pkg_As__c

Contains information about the recipient of the deployment package. This object is available in API version 53.0 and later.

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
-   **Description**: Unique identification of the record.

### RecordTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the record type.

    This is a relationship field.

-   **Relationship Name**: RecordType
-   **Relationship Type**: Lookup
-   **Refers To**: RecordType

### cgc_sync__Assignment_Type__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Information about to whom the deployment package is assigned.
-   **Default value**: `All`
-   **Possible values**:

    -   `All`
    -   `User`

### cgc_sync__Installation_Deadline__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Last date by which the deployment package must be installed on the device.

### cgc_sync__Publishing_Date__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Date from which the deployment package is available for download.

### cgc_sync__State__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: State of the deployment package.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    If( cgc_sync__Sync_Mobile_App_Depl_Pkg__r.cgc_sync__Revoked__c, "Revoked", If(cgc_sync__Publishing_Date__c > NOW() ,
    "Scheduled","Published"))
    ```


### cgc_sync__Sync_Mobile_App_Depl_Pkg__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Deployment package to which the assignment belongs.
-   **Relationship Name**: cgc_sync__Sync_Mobile_App_Depl_Pkg__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgc_sync__Sync_Mobile_App_Depl_Pkg__c (the master object)

### cgc_sync__User__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: User to whom the deployment package is assigned.
-   **Relationship Name**: cgc_sync__User__r
-   **Relationship Type**: Lookup
-   **Refers To**: User

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, the version details are available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgc_sync__Sync_Mobile_App_Depl_Pkg_As__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgc_sync__Sync_Mobile_App_Depl_Pkg_As__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgc_sync__Sync_Mobile_App_Depl_Pkg_As__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgc_sync__Sync_Mobile_App_Depl_Pkg_As__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

