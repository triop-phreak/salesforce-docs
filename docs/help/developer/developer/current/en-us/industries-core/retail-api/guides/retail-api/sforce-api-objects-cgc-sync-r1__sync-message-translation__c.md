---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 236ec90d9af18eeba859a1e9ba394e44fa0e414be81c5980c300412b8cde64fe
title: cgc_sync__Sync_Message_Translation__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgc-sync-r1__sync-message-translation__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-message-translation__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: affcb9a0ad574434034ca71d50d3a4a992196a5caa2b2a46184894af8bf3110a
products:
  - Consumer Goods
---

# cgc_sync__Sync_Message_Translation__c

Contains translated sync messages. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the translation file.

### cgc_sync__LanguageCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Language code of the translation file, such as `en_US`.

### cgc_sync__Language__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the language.

### cgc_sync__Sync_Message__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Refers to the sync message record.

    This is a relationship field.

-   **Relationship Name**: cgc_sync__Sync_Message__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgc_sync__Sync_Message__c (the master object)

### cgc_sync__Text__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Translated text.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, the version details are available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgc_sync__Sync_Message_Translation__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgc_sync__Sync_Message_Translation__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgc_sync__Sync_Message_Translation__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgc_sync__Sync_Message_Translation__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

