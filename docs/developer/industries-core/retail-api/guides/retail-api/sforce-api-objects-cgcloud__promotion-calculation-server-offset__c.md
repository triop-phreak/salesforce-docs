---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbdbce420a59043539718a40672948c793964d42cdeb05630fca3b8a4e81afc7
title: cgcloud__Promotion_Calculation_Server_Offset__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__promotion-calculation-server-offset__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-calculation-server-offset__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d803c752bd25643005fd76d78ba4287b8c804ef153b6b51fc0eca3bd1d45636b
products:
  - Consumer Goods
---

# cgcloud__Promotion_Calculation_Server_Offset__c

Stores the time range during which the server (Offplatform) calculates a Promotion. This object is available in API version 54.0 and later.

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
-   **Description**: The SetupOwnerId field on Hierarchy Custom Settings stores the Org, Profile, or User that's associated with a custom setting record.

    This is a polymorphic relationship field.

-   **Relationship Name**: SetupOwner
-   **Relationship Type**: Lookup
-   **Refers To**: Organization, Profile, User

### cgcloud__Days_After__c

-   **Type**: double
-   **Properties**: Create, Defaulted on create, Filter, Nillable, Sort, Update
-   **Description**: Not used at the moment: used to schedule promotions for calculations. Only those promotions are scheduled that overlap with this time range: [today() - Days_Before__c, today + Days_After__c].

### cgcloud__Days_Before__c

-   **Type**: double
-   **Properties**: Create, Defaulted on create, Filter, Nillable, Sort, Update
-   **Description**: Not used at the moment: used to schedule promotions for calculations. Only those promotions are scheduled that overlap with this time range: [today() - Days_Before__c, today + Days_After__c].

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Promotion_Calculation_Server_Offset__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Promotion_Calculation_Server_Offset__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Promotion_Calculation_Server_Offset__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Promotion_Calculation_Server_Offset__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Promotion_Calculation_Server_Offset__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

