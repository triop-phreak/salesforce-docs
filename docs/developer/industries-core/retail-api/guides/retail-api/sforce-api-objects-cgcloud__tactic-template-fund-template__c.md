---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 095474ceeb8d6c20723c7bf9e5eaaaed2284b8b3001986d439bb41b93c612124
title: cgcloud__Tactic_Template_Fund_Template__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__tactic-template-fund-template__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__tactic-template-fund-template__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecc808e2543d4fb3ae0d261ededf1a53e607a705e37af8991df40f5920a1d2d5
products:
  - Consumer Goods
---

# cgcloud__Tactic_Template_Fund_Template__c

Junction object between tactic template and fund template. This object defines the valid fund types for the given tactic template. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastActivityDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The date when a User last did something related to the record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Default__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the current fund template is the default fund type for a tactic template. For each tactic template, only one default fund type can exist.
-   **Default value**: `false`

### cgcloud__Fund_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the fund template.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Fund_Template__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Fund_Template__c (Detail object)

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of Tactic Template Fund Template.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_self")
    ```


### cgcloud__Tactic_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the tactic template.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Tactic_Template__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Tactic_Template__c (Master object)

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Tactic_Template_Fund_Template__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Tactic_Template_Fund_Template__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Tactic_Template_Fund_Template__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Tactic_Template_Fund_Template__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Tactic_Template_Fund_Template__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

