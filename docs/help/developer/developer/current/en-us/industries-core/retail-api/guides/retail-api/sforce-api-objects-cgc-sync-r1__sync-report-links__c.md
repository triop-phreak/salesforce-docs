---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bce8869b3f30e9c7120e03f6afb940ac34559a4ef1a4963e427062716c25bdbe
title: cgc_sync__Sync_Report_Links__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgc-sync-r1__sync-report-links__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-report-links__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f525179b828ee3d1b62f1e6f848e5a4c6aa097a3d250e85cd78c506f4841230
products:
  - Consumer Goods
---

# cgc_sync__Sync_Report_Links__c

Contains information about the conjunction object for reports and related logs. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Unique identification of the record.

### SetupOwnerId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the setup owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: SetupOwner
-   **Relationship Type**: Lookup
-   **Refers To**: Organization, Profile, User

### cgc_sync__Device_Event_Logs_Id__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Report ID of the device event logs.

### cgc_sync__KPI_Id__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Report ID of the API's Key Performance Indicators (KPIs).

### cgc_sync__Sync_History_Id__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Report ID of the sync history.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, the version details are available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgc_sync__Sync_Report_Links__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgc_sync__Sync_Report_Links__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgc_sync__Sync_Report_Links__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgc_sync__Sync_Report_Links__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

