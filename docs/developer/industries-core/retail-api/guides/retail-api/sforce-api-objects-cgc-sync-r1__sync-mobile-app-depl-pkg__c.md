---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f246502e1b02f1663312ca513f8d24c8eec789a0505abd0d184d01f383204afb
title: cgc_sync__Sync_Mobile_App_Depl_Pkg__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgc-sync-r1__sync-mobile-app-depl-pkg__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-mobile-app-depl-pkg__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ccb836a6afb2ef022ec3d577bc470d687b0cd542f47f8a3cb70c5155860c1f5c
products:
  - Consumer Goods
---

# cgc_sync__Sync_Mobile_App_Depl_Pkg__c

Deployment packages that contain application runtime artifacts of the mobile app. This object is available in API version 53.0 and later.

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

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### RecordTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the record type.

    This is a relationship field.

-   **Relationship Name**: RecordType
-   **Relationship Type**: Lookup
-   **Refers To**: RecordType

### cgc_sync__AggregatedState__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Deployment package state.

    This is a calculated field.

-   **Possible values**:

    -   Initial
    -   Revoked
    -   Scheduled
    -   Published
    -   Published (partially)
-   **Formula**:

    
    ```nolang
    IF(cgc_sync__Revoked__c = True, "Revoked",     
      IF(cgc_sync__Assignment_to_All__c + cgc_sync__Assignment_to_User__c == 0, 'Initial', 
        IF(cgc_sync__MinPublishingDate__c > NOW() && cgc_sync__MaxPublishingDate__c > NOW(), 'Scheduled', 
          IF(cgc_sync__MinPublishingDate__c <= NOW() && cgc_sync__MaxPublishingDate__c <= NOW(), 'Published', 'Published (partially)')
        )
      )
    )
    
    ```


### cgc_sync__Assignment__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Display assignment type and number of assignments per assignment type in .csv format.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    If( cgc_sync__Assignment_to_All__c = 0 && cgc_sync__Assignment_to_User__c = 0, 'Not assigned', 
    If( cgc_sync__Assignment_to_All__c > 0, 'All', '') &
    If( cgc_sync__Assignment_to_All__c > 0 && cgc_sync__Assignment_to_User__c > 0, ', ', '') &
    If( cgc_sync__Assignment_to_User__c > 0, 'User(' & Text(cgc_sync__Assignment_to_User__c) & ')', ''))
    
    ```


### cgc_sync__Assignment_to_All__c

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Deployment package that users can download.

    This is a calculated field.


### cgc_sync__Assignment_to_User__c

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Deployment package that a specific user can download.

    This is a calculated field.


### cgc_sync__Deployment_Type__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Deployment type of the mobile app package.
-   **Default value**: `Complete RTA`
-   **Possible values**:

    -   `Complete RTA`
    -   `Delta RTA`
    -   `Full`
    -   `Pictures`

### cgc_sync__Description__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Description of the mobile deployment package.

### cgc_sync__Installation_Deadline__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Date and time by when this package must be installed.

### cgc_sync__MaxPublishingDate__c

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Date and time by when this package must be published.

    This is a calculated field.


### cgc_sync__MinPublishingDate__c

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Date from which this package can be published.

    This is a calculated field.


### cgc_sync__Name__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the deployment mobile package.

### cgc_sync__Publish_Date_Time__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Date and time when this package is made available to a user's devices.

### cgc_sync__Registration_Date_Time__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Timestamp when the deployment package record was created.

### cgc_sync__Registration_User__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: User who registered the package.

    This is a relationship field.

-   **Relationship Name**: cgc_sync__Registration_User__r
-   **Relationship Type**: Lookup
-   **Refers To**: User

### cgc_sync__Revoked__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the deployment mobile package is revoked (`true`) or not (`false`). A revoked deployment mobile package isn’t available for download.
-   **Default value**: `false`

### cgc_sync__Version__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Version of the deployment package.

## Associated Objects

This object has these associated objects. If the API version isn’t specified, the version details are available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgc_sync__Sync_Mobile_App_Depl_Pkg__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgc_sync__Sync_Mobile_App_Depl_Pkg__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgc_sync__Sync_Mobile_App_Depl_Pkg__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgc_sync__Sync_Mobile_App_Depl_Pkg__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

