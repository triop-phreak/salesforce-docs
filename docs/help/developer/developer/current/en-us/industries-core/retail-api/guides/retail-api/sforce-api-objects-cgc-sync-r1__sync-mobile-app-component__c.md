---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66e0710874eabd11168d6395ae8218bf1d8c74619863999fa5be8e1a545b0864
title: cgc_sync__Sync_Mobile_App_Component__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgc-sync-r1__sync-mobile-app-component__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-mobile-app-component__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03351513228ff181d78e846761393e09367fcdcf261acc92913e4507288026c2
products:
  - Consumer Goods
---

# cgc_sync__Sync_Mobile_App_Component__c

Contains the settings for different customizable UI components in the theme. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Unique identification of the theme.

### cgc_sync__Color__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Refers to the color code that's used in the mobile app. This can be a color code macro or an RGBA code.

### cgc_sync__Description__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Describes the `__property_name__c` property.

### cgc_sync__Property_Name__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Unique names of the mobile app framework control to adjust the color based on themes.

### cgc_sync__Property_Type__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Property type of the UI component.
-   **Default value**: `Color`
-   **Possible values**:

    -   `Button`
    -   `Color`

### cgc_sync__Sync_Mobile_App_Theme__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Refers to the mobile app theme.

    This is a relationship field.

-   **Relationship Name**: cgc_sync__Sync_Mobile_App_Theme__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgc_sync__Sync_Mobile_App_Theme__c (the master object)

## Additional information

Associated Objects

This object has these associated objects. If the API version isn’t specified, the version details are available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgc_sync__Sync_Mobile_App_Component__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgc_sync__Sync_Mobile_App_Component__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgc_sync__Sync_Mobile_App_Component__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgc_sync__Sync_Mobile_App_Component__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

