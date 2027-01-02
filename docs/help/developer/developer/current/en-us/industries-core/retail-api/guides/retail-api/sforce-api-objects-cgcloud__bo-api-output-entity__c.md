---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 571e4ab05324469d7a396aa9c6ecd18aec95f97b95e15f9d352d5fdec42117c6
title: cgcloud__BO_API_Output_Entity__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__bo-api-output-entity__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__bo-api-output-entity__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9af583a6847e9dc6167b55800daa82f6a29530b6e8446c89ca0969fb0f1fa09
products:
  - Consumer Goods
---

# cgcloud__BO_API_Output_Entity__c

This table stores the output entities of the Business Object API. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of this record.

### cgcloud__BO_API_Entity__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the Business Object API Entity.

    This is a relationship field.

-   **Relationship Name**: cgcloud__BO_API_Entity__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__BO_API_Entity__c (Detail object)

### cgcloud__BO_API__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the Business Object API record.

    This is a relationship field.

-   **Relationship Name**: cgcloud__BO_API__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__BO_API__c (Master object)

### cgcloud__Unique_Key__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Stores schema constraints.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__BO_API_Output_Entity__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__BO_API_Output_Entity__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__BO_API_Output_Entity__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__BO_API_Output_Entity__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__BO_API_Output_Entity__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

