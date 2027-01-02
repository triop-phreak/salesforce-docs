---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e32c7422192cc39628c0b19d6f0d9f542454432ac98cb6600eac931825e32fab
title: cgcloud__Promotion_Template_Hierarchy__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__promotion-template-hierarchy__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-template-hierarchy__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5752c321725882f101ffc37cef7cd5f80c289a217470f86199b415198179ef34
products:
  - Consumer Goods
---

# cgcloud__Promotion_Template_Hierarchy__c

Object that helps create promotion hierarchies. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Child_Promo_Relevant_KPI_Definition_1__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Lookup to the first KPI that's used to transfer values from the parent to the child process.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Child_Promo_Relevant_KPI_Definition_1__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__KPI_Definition__c

### cgcloud__Child_Promo_Relevant_KPI_Definition_2__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Lookup to the first KPI that's used to transfer values from the parent to the child process.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Child_Promo_Relevant_KPI_Definition_2__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__KPI_Definition__c

### cgcloud__Child_Promo_Relevant_KPI_Definition_3__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Lookup to the first KPI that's used to transfer values from the parent to the child process.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Child_Promo_Relevant_KPI_Definition_3__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__KPI_Definition__c

### cgcloud__Child_Promotion_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Lookup to a promotion template.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Child_Promotion_Template__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Promotion_Template__c

### cgcloud__Copied_Components__c

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Update
-   **Description**: Components of a promotion that must be copied to the child promotion when a promotion is copied or derived.
-   **Possible values**:

    -   `ManualInput`—Manual Input
    -   `Notes`
    -   `Products`
    -   `Tactics`

### cgcloud__Parent_Child_Usage_Combo__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: It stores the combination of parent promotion template and child promotion template for Derive Usage to avoid duplication of entries.

### cgcloud__Parent_Promotion_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the parent (current) promotion template.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Parent_Promotion_Template__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Promotion_Template__c (the master object)

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of the Promotion Template Hierarchy.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


### cgcloud__Usage__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Defines the process type for which the relation record is used.
-   **Possible values**:

    -   `Copy`
    -   `Derive`
    -   `Push`

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Promotion_Template_Hierarchy__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Promotion_Template_Hierarchy__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Promotion_Template_Hierarchy__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[cgcloud__Promotion_Template_Hierarchy__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Promotion_Template_Hierarchy__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

