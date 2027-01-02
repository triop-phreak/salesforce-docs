---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9812c8426dc255ce190d2337bb40adac6da36b4edf819c82baaf1a7f9154834
title: cgcloud__Segmentation_Rule_Def_Column__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__segmentation-rule-def-column__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__segmentation-rule-def-column__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e7c519693fe09fdd73c3fd7e346b5da0c2b442c3f5a365bce30695c1ed02741
products:
  - Consumer Goods
---

# cgcloud__Segmentation_Rule_Def_Column__c

This object defines the query attributes of the Segmentation Rule Definition. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Field_Alias__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Alias that's specified in the SOQL building.

### cgcloud__Field_Default__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Default value that's shown when the input mask is rendered for this field.

### cgcloud__Field_List_Template__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: If the field type is List, then this field defines the content of the list.
-   **Possible values**:

    -   `number`
    -   `picklist`
    -   `text`

### cgcloud__Field_Number_Digits__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: For Number fields, it defines the number of digits after the decimal point.

### cgcloud__Field_Picklist_Target__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: If the field type is either Picklist or List with the template as Picklist, then this field defines the picklist to choose. The format is \<sObject\>.\<Attribute\>. This field is ignored for any other field type.

### cgcloud__Field_Regex__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Applies to user input. If the input is a list, the regex applies to each list entry separately.

### cgcloud__Field_Title__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Defines the label of the field that used to define segmentation parameters.

### cgcloud__Field_Type__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Defines the type of field that's used to define segmentation parameters.
-   **Default value**: `text`
-   **Possible values**:

    -   `boolean`
    -   `date`
    -   `list`
    -   `number`
    -   `picklist`
    -   `text`

### cgcloud__Segmentation_Rule_Def__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the segmentation rule definition.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Segmentation_Rule_Def__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Segmentation_Rule_Def__c (Master object)

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Segmentation_Rule_Def_Column__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Segmentation_Rule_Def_Column__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Segmentation_Rule_Def_Column__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Segmentation_Rule_Def_Column__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Segmentation_Rule_Def_Column__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

