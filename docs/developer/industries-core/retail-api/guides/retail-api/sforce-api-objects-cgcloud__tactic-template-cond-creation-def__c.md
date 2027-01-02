---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3eaa4285b62ece120177e1f604ea43786d9266fa1211a38528607bf6cef26ef8
title: cgcloud__Tactic_Template_Cond_Creation_Def__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__tactic-template-cond-creation-def__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__tactic-template-cond-creation-def__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2a18c0900f51514290e59b0031da46200e4e0ec0a7e032c53c67bfb770b4ab5
products:
  - Consumer Goods
---

# cgcloud__Tactic_Template_Cond_Creation_Def__c

Contains the configuration of condition creation definitions that will be generated for the related tactic. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Additional_KPI_Definition_1__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Additional value that will be stored with the condition.

    This field is a relationship field.

-   **Relationship Name**: cgcloud__Additional_KPI_Definition_1__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__KPI_Definition__c

### cgcloud__Additional_KPI_Definition_2__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Additional value that will be stored with the condition.

    This field is a relationship field.

-   **Relationship Name**: cgcloud__Additional_KPI_Definition_2__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__KPI_Definition__c

### cgcloud__Additional_KPI_Definition_3__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Additional value that will be stored with the condition.

    This field is a relationship field.

-   **Relationship Name**: cgcloud__Additional_KPI_Definition_3__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__KPI_Definition__c

### cgcloud__Allowed_Product_Levels__c

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Restricted picklist, Update
-   **Description**: Defines the eligible product levels when determining automatically the product levels on condition. Set only when product level defined in TTCCD is empty.
-   **Possible values**:

    -   `Brand`
    -   `Category`
    -   `Component`
    -   `Flavor`
    -   `Package`
    -   `Product`
    -   `SubCategory`

### cgcloud__Change_Rule__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Defines the rule to handle past conditions.
-   **Default value**: `finish`
-   **Possible values**:

    -   `finish`
    -   `update`

### cgcloud__Check_For_Duplicates__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Defines whether the system reports generated internal conditions conflicting with pre-existing conditions.
-   **Default value**: `true`

### cgcloud__Measure_Code__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Measure code of the condition.

### cgcloud__Product_Level__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Defines the product level at which the condition is created.
-   **Possible values**:

    -   `Brand`
    -   `Category`
    -   `Component`
    -   `Flavor`—Sub Brand
    -   `Package`—Product Price Group
    -   `Product`
    -   `SubCategory`

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of the Tactic Template Condition Creation Definition related list record.

    This field is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__RECORD_LINK, "_top")
    ```


### cgcloud__Source_Kpi_Definition__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Defines the KPI used to generate conditions.

    This field is a relationship field.

-   **Relationship Name**: cgcloud__Source_Kpi_Definition__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__KPI_Definition__c

### cgcloud__Tactic_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to Tactic Template.

    This field is a relationship field.

-   **Relationship Name**: cgcloud__Tactic_Template__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Tactic_Template__c (the master object)

### cgcloud__Targets__c

-   **Type**: multipicklist
-   **Properties**: Create, Defaulted on create, Filter, Nillable, Restricted picklist, Update
-   **Description**: Defines in which tables the conditions are generated.
-   **Default value**: `External`
-   **Possible values**:

    -   `External`
    -   `Internal`

### cgcloud__Unique_Measure_Code__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: This is a helper field which is used to ensure that a measure code can only be assigned once to a TCCD of a tactic template. TacticTemplate.Id|MeasureCode, where Measure code is either directly assigned to the rule or the editable measure code of the source KPI definition as fallback.

## Associated Objects

### Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgcloud__Tactic_Template_Cond_Creation_Def__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Tactic_Template_Cond_Creation_Def__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Tactic_Template_Cond_Creation_Def__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[cgcloud__Tactic_Template_Cond_Creation_Def__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Tactic_Template_Cond_Creation_Def__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

