---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f6fb93514878d1c4bcb15d699a518f2b6ef3e30d12b7f1ef0bf735499380812
title: cgc_sync__Sync_Mobile_App_PL_Map_Ext__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgc-sync-r1__sync-mobile-app-pl-map-ext__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-mobile-app-pl-map-ext__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e48b0de3acddb6e73064f60884053ed141f458e51a55b92fde8c77e05e1ca69c
products:
  - Consumer Goods
---

# cgc_sync__Sync_Mobile_App_PL_Map_Ext__c

Contains the mapping information of picklists and dropdown boxes in the mobile app. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgc_sync__Business_Area__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Key used to segregate business areas.
-   **Default value**: `0000`

### cgc_sync__Code__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Picklist code.

### cgc_sync__Ignore_On_Mobile_App__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether to ignore elements in the mobile app (`true`) or not (`false`).
-   **Default value**: `false`

### cgc_sync__ImageId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Image ID of the icon of the corresponding picklist value.

### cgc_sync__ParentPicklist__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Refers to the picklist-mapping record.

    This is a relationship field.

-   **Relationship Name**: cgc_sync__ParentPicklist__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgc_sync__Sync_Mobile_App_PL_Map__c (the master object)

### cgc_sync__Picklist_Value__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Picklist value.

### cgc_sync__ShortText_Language_1__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Short text for language 1 to display for this sales org.

### cgc_sync__ShortText_Language_2__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Short text for language 2 to display for this sales org.

### cgc_sync__ShortText_Language_3__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Short text for language 3 to display for this sales org.

### cgc_sync__ShortText_Language_4__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Short text for language 4 to display for this sales org.

### cgc_sync__Sort__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Order of values in the picklist.

### cgc_sync__Text_Language_1__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text for language 1 to display for this sales org.

### cgc_sync__Text_Language_2__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text for language 2 to display for this sales org.

### cgc_sync__Text_Language_3__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text for language 3 to display for this sales org.

### cgc_sync__Text_Language_4__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text for language 4 to display for this sales org.

### cgc_sync__ValidationCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Value to filter picklist items.

## Associated Objects

This object has these associated objects. If the API version isn’t specified, the version details are available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgc_sync__Sync_Mobile_App_PL_Map_Ext__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgc_sync__Sync_Mobile_App_PL_Map_Ext__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgc_sync__Sync_Mobile_App_PL_Map_Ext__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgc_sync__Sync_Mobile_App_PL_Map_Ext__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

