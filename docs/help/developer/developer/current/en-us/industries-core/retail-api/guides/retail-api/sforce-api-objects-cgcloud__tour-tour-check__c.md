---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4dcd7ea263f8396c59b0d646047e658d24020f7c4dd351685ef72fc3776feb74
title: cgcloud__Tour_Tour_Check__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__tour-tour-check__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__tour-tour-check__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1603c82c074520b019257cb7e03436dd6ffa80289a11a6cc6f4bb6ac248d57d4
products:
  - Consumer Goods
---

# cgcloud__Tour_Tour_Check__c

Stores the details of the relationship between tour and tour check. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Answer__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specified whether the answer has been given.
-   **Default value**: `false`

### cgcloud__Check_Type__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the check type of the tour check.
-   **Default value**: `VehicleCheck`
-   **Possible values**:

    -   `SafetyCheck`—Safety Check
    -   `VehicleCheck`—Vehicle Check

### cgcloud__Sort__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Sort number.

### cgcloud__Tour_Check_Description__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Specifies the description of the tour check.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Tour_Check__r.cgcloud__Description__c
    ```


### cgcloud__Tour_Check__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the tour check.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Tour_Check__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Tour_Check__c

### cgcloud__Tour__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the tour.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Tour__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Tour__c (Master object)

### cgcloud__Usage__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Usage of the tour check.
-   **Possible values**:

    -   `E`—End of Day
    -   `S`—Start of Day

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Tour_Tour_Check__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Tour_Tour_Check__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Tour_Tour_Check__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Tour_Tour_Check__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Tour_Tour_Check__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

