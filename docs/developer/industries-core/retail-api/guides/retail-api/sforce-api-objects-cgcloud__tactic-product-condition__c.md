---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b85aba54efb51254f78ea68ad83f9903f283848d6094cc12ddf90a474af1b69
title: cgcloud__Tactic_Product_Condition__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__tactic-product-condition__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__tactic-product-condition__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f45bdf8f7da37a3382f76ebbd4d92b2cf589f601787e4c31b5b9af8039dac3f
products:
  - Consumer Goods
---

# cgcloud__Tactic_Product_Condition__c

Use this object to store the internal conditions that are generated out of promotions. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### cgcloud__Additional_KPI_Value_1__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Value of Additional Condition KPI 1 if it's defined in the template of the related tactic.

### cgcloud__Additional_KPI_Value_2__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Value of Additional Condition KPI 2 if it's defined in the template of the related Tactic.

### cgcloud__Additional_KPI_Value_3__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Value of Additional Condition KPI 3 if it's defined in the template of the related Tactic.

### cgcloud__Bom_Header_Product__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the BOM header of the product that was used to generate this condition.

    This field is a relationship field.

    This field is available in API version 55.0 and later.

-   **Relationship Name**: cgcloud__Bom_Header_Product__r
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### cgcloud__Export_Status__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Defines the status of the export process.
-   **Default value**: `Initial`
-   **Possible values**:

    -   `Failed`
    -   `Initial`
    -   `Processed`

### cgcloud__Exported_Version__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Version of the exported record.

### cgcloud__In_Product_Filter_Result__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the product is available because it is in the result of the product filter (or, products under this group are in the result of the product filter).
-   **Default value**: `false`

### cgcloud__Last_Synced_Date_Time__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Date on which the record was last synced.

### cgcloud__Last_Synced_Version__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Version of the record that's synchronized from off-platform.

### cgcloud__Listed__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the product is available because it is listed (or, products under this group are listed).
-   **Default value**: `false`

### cgcloud__Measure_Code__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The measure code of the condition source KPI that was used to generate this condition.

    This field is available in API version 55.0 and later.


### cgcloud__Off_Platform_Id__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: GUID generated off-platform.

### cgcloud__Product_Part__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the product part linking the BOM component to its header.

    This field is a relationship field.

    This field is available in API version 55.0 and later.

-   **Relationship Name**: cgcloud__Product_Part__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Product_Part__c

### cgcloud__Product__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Product (group) for which the condition is generated.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Product__r
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### cgcloud__Status__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Status of the promotion to which the tactic belongs.
-   **Possible values**:

    -   `Cancelled`
    -   `Committed`
    -   `Deleted`
    -   `ForApproval`
    -   `Modeling`
    -   `Planning`
    -   `Preparation`
    -   `Rejected`

### cgcloud__Tactic__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Tactic that generated the condition.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Tactic__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Tactic__c

### cgcloud__Valid_From__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Start date of the condition.

### cgcloud__Valid_Thru__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: End date of the condition.

### cgcloud__Value__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Value of the condition.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Tactic_Product_Condition__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Tactic_Product_Condition__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Tactic_Product_Condition__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Tactic_Product_Condition__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Tactic_Product_Condition__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

