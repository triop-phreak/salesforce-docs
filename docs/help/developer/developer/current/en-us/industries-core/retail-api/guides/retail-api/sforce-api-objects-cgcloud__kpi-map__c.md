---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a09259e01f621562f79929c683c917899cc56821cfcc36cf4eb07b273b783a1
title: cgcloud__KPI_Map__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__kpi-map__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__kpi-map__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 021ac2c9c13332adeab96fc826f14a0584e74b209545a33f425d4b1e09c03298
products:
  - Consumer Goods
---

# cgcloud__KPI_Map__c

Holds the information about the KPI Map configuration. This object is available in API version 54.0 and later.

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
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Unique identification of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: `Owner`
-   **Relationship Type**: Lookup
-   **Refers To**: `Group`, `User`

### cgcloud__Description__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: KPI map description.

### cgcloud__Field_Name__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Defines the field that belongs to sObject Type and is used for KPI mapping.

### cgcloud__Fund_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the fund template. If the fund template isn't specified, then this is the default mapping for all fund records. If the fund template is specified, then the mapping is specific to the related fund records.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Fund_Template__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Fund_Template__c

### cgcloud__KPI_Definition_Code__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Measure code from the KPI Definition lookup.

### cgcloud__KPI_Definition__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the KPI definition to be used in the mapping.

    This is a relationship field.

-   **Relationship Name**: `cgcloud__KPI_Definition__r`
-   **Relationship Type**: Lookup
-   **Refers To**: `cgcloud__KPI_Definition__c`

### cgcloud__Precision__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Holds the total number of digits allowed for the target field.

### cgcloud__Promotion_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the promotion template. If the promotion template isn't specified, then this is the default mapping for all promotion records. If the promotion template is specified, then the mapping is specific to the related promotion records.

    This is a relationship field.

-   **Relationship Name**: `cgcloud__Promotion_Template__r`
-   **Relationship Type**: Lookup
-   **Refers To**: `cgcloud__Promotion_Template__c`

### cgcloud__RBF_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the rate-based funding (RBF) template. If the RBF template isn't specified, then this is the default mapping for all RBF records. If the RBF template is specified, then the mapping is specific to the related RBF records.

    This is a relationship field.

-   **Relationship Name**: `cgcloud__RBF_Template__r`
-   **Relationship Type**: Lookup
-   **Refers To**: `cgcloud__RBF_Template__c`

### cgcloud__SObject_Type__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Defines the type of sObject supported for KPI mapping.

### cgcloud__Sales_Org__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Describes the sales org that the KPI map belongs to.
-   **Possible values**:

    -   `0000`
    -   `0001`
    -   `0002`
    -   `0003`

### cgcloud__Scale__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Holds the number of decimal places allowed for the target field.

### cgcloud__Tactic_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the Tactic template. If the tactic template isn't specified, then this is the default mapping for all tactic records. If the tactic template is specified, then the mapping is specific to the related tactic records.

    This is a relationship field.

-   **Relationship Name**: `cgcloud__Tactic_Template__r`
-   **Relationship Type**: Lookup
-   **Refers To**: `cgcloud__Tactic_Template__c`

## Associated Objects

### Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgcloud__KPI_Map__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__KPI_Map__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__KPI_Map__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[cgcloud__KPI_Map__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__KPI_Map__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

