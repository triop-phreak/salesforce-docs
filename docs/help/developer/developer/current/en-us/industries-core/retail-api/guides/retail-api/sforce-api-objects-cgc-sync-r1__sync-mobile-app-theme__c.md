---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bee2b2136cc4d836d5ee7f307461cb87e00c286d1be56114d8e623da1b2bf4fb
title: cgc_sync__Sync_Mobile_App_Theme__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgc-sync-r1__sync-mobile-app-theme__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-mobile-app-theme__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a3fd3c56e435d42ed757eecd71b8bf2dd5707515e1333ed845e0460c6c468b2
products:
  - Consumer Goods
---

# cgc_sync__Sync_Mobile_App_Theme__c

Represents the themes of a mobile app. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Date when the record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Date when the record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Unique identification of the mobile app theme.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### cgc_sync_Attachment_Id__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Refers to the theme icon or image file.

### cgc_sync_Attachment_Name__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the attached .zip file.

### cgc_sync_Description__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Description of the theme.

### cgc_sync_Label_Languages__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The key-value pair of language codes and related translated label text for the theme name. For example,

    
    ```nolang
    {"en": "Dark Theme", "de" : "dunkles theme"}
    ```


### cgc_sync_isActive__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the theme is active (`true`) or not (`false`). Only active themes are available on the mobile device.
-   **Default value**: `false`

### cgc_sync_isCore__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the theme is editable (`false`) or not (`true`). If set as true, the client or project cannot edit the theme.
-   **Default value**: `false`

### cgc_sync_isDefault__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the theme is a default theme (`true`) or not (`false`).
-   **Default value**: `false`

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, the version details are available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgc_sync_Sync_Mobile_App_Theme__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgc_sync_Sync_Mobile_App_Theme__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgc_sync_Sync_Mobile_App_Theme__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgc_sync_Sync_Mobile_App_Theme__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

