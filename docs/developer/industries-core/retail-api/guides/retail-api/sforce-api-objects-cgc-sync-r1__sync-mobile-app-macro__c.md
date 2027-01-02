---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d0230f7cfb2a84586a6e18b8f03504eae769b5a9522cc8c9d76d6b5e68315a2
title: cgc_sync__Sync_Mobile_App_Macro__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgc-sync-r1__sync-mobile-app-macro__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-mobile-app-macro__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa8839bab223c7651358c422f7f76f8db485f50a00bca50214726e3d134fb176
products:
  - Consumer Goods
---

# cgc_sync__Sync_Mobile_App_Macro__c

Contains the color macros that are used for themes. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Unique identification of the record.

### RecordTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the record type.

    This is a relationship field.

-   **Relationship Name**: RecordType
-   **Relationship Type**: Lookup
-   **Refers To**: RecordType

### cgc_sync__Color__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Color code of the mobile device. This can be a color macro or an RGBA code.

### cgc_sync__Description__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Describes where this color code is used in the mobile device.

### cgc_sync__Macro_Type__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Color code of the mobile device. This can be a color macro or an RGBA code.
-   **Possible values**:

    -   `Button`
    -   `Color`
    -   `Image`

### cgc_sync__Sync_Mobile_App_Theme__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Refers to the mobile app theme.

    This is a relationship field.

-   **Relationship Name**: cgc_sync__Sync_Mobile_App_Theme__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgc_sync__Sync_Mobile_App_Theme__c (the master object)

## Associated Objects

This object has these associated objects. If the API version isn’t specified, the version details are available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgc_sync__Sync_Mobile_App_Macro__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgc_sync__Sync_Mobile_App_Macro__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgc_sync__Sync_Mobile_App_Macro__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgc_sync__Sync_Mobile_App_Macro__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

