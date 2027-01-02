---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0ce227df6d6367c8ad2cec0c99a41a7b3d6482e9bca90b24f71d72daaa66cd5
title: cgcloud__Consider_Default_SalesOrg__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__consider-default-salesorg__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__consider-default-salesorg__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc7fd1d943c648b92e380a214cf3044aab5789e0f6ad356c2876dbe0c7a719c2
products:
  - Consumer Goods
---

# cgcloud__Consider_Default_SalesOrg__c

Use this object to assign Global Sales Org. This object is available in API version 54.0 and later.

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

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Consider_Default_SalesOrg__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Consider_Default_SalesOrg__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Consider_Default_SalesOrg__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Consider_Default_SalesOrg__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Consider_Default_SalesOrg__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

