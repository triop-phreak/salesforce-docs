---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ef2d624554128648d83ea6603f874430880d9d90d63ae11efce090b4a87ee0e
title: cgc_sync__Sync_Named_Query__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgc-sync-r1__sync-named-query__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-named-query__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31b8fa046d94bd59267827c44d9359a13464e337139c97a096828d1b3f17404e
products:
  - Consumer Goods
---

# cgc_sync__Sync_Named_Query__c

Contains details and SOQL (Salesforce Object Query Language) statements for a named query. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Sort, Update
-   **Description**: Unique identification of the record.

### SetupOwnerId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the setup owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: SetupOwner
-   **Relationship Type**: Lookup
-   **Refers To**: Organization, Profile, User

### cgc_sync_Bindable_Name__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Name of the named query.

### cgc_sync_SOQL_Statement2__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Second part of the SOQL statement.

### cgc_sync_SOQL_Statement3__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Third part of the SOQL statement.

### cgc_sync_SOQL_Statement4__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Fourth part of the SOQL statement.

### cgc_sync_SOQL_Statement__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: SOQL statement that's used to retrieve data from the back end of the mobile device

### cgc_sync_Type__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Type of named query that's used.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, the version details are available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgc_sync_Sync_Named_Query__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgc_sync_Sync_Named_Query__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgc_sync_Sync_Named_Query__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgc_sync_Sync_Named_Query__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

