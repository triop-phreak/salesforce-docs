---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1905228e54dad55d2e9a991c016dac9798127dabbea5ee8902ceb835538aea5c
title: cgcloud__Organization_Setting__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__organization-setting__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__organization-setting__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10ee7bbdb4d2b73650c3038f5cba29952222253bc2d678858361599474242b20
products:
  - Consumer Goods
---

# cgcloud__Organization_Setting__c

This object enables or disables the role hierarchy in a call module. This object is available in API version 54.0 and later.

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
-   **Description**: The SetupOwnerId field on Hierarchy Custom Settings stores either the Org, Profile, or User that's associated to a custom setting record.

    This is a polymorphic relationship field.

-   **Relationship Name**: SetupOwner
-   **Relationship Type**: Lookup
-   **Refers To**: Organization, Profile, User

### cgcloud__Role_Hierarchy_Disabled__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Enables or disables the role hierarchy in a call module.
-   **Default value**: `false`

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Organization_Setting__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Organization_Setting__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Organization_Setting__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Organization_Setting__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Organization_Setting__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

