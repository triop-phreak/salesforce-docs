---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0190b807e27c1063aa769657f4c5c7b8f58665332d8bd5d1117adf4968c5b423
title: cgcloud__Account_Set_Account__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__account-set-account__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-set-account__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f13233ad890a6dd067494319e424530991b00ac3d4d8ed06a17999b9d880cd80
products:
  - Consumer Goods
---

# cgcloud__Account_Set_Account__c

Junction object between Customer and Customer Set. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Account_Set_Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to Customer.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account_Set_Account__r
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### cgcloud__Account_Set__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to Customer Set.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Account_Set__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Account_Set__c (the master object)

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of the Customer set Customer record.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


## Associated Objects

### Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgcloud__Account_Set_Account__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Account_Set_Account__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Account_Set_Account__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[cgcloud__Account_Set_Account__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Account_Set_Account__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

