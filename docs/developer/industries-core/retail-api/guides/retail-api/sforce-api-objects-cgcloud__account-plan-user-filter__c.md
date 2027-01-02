---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 691ff46d40f3c6897e4d9995ae08a7b18bcad5a36733d67e3aa299ec360b8cb5
title: cgcloud__Account_Plan_User_Filter__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__account-plan-user-filter__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-plan-user-filter__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e5478de1e080fa1dfe73e93c4d5498bda7a7175e0b5d0f1e08c7ca3e493d062
products:
  - Consumer Goods
---

# cgcloud__Account_Plan_User_Filter__c

Contains the filter selections of a user for a planning account. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Name of this record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### cgcloud__Account_Plan__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the customer business plan.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account_Plan__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Account_Plan__c

### cgcloud__Filter__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Contains the filter selection in the JSON format.

### cgcloud__User__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the user.

    This is a relationship field.

-   **Relationship Name**: cgcloud__User__r
-   **Relationship Type**: Lookup
-   **Refers To**: User

## Associated Objects

### Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgcloud__Account_Plan_User_Filter__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Account_Plan_User_Filter__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Account_Plan_User_Filter__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[cgcloud__Account_Plan_User_Filter__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Account_Plan_User_Filter__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

