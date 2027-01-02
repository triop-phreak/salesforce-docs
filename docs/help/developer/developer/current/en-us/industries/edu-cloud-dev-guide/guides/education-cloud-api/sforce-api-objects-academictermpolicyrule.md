---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d98d1552bc98dae9524412408a2b796387c4f5998d1b07451120d993222b98ec
title: AcademicTermPolicyRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-academictermpolicyrule.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academictermpolicyrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b67f796e08a6fd78067860e24deeb1f2203b5ad6845e7c74f9e633f112370c88
products:
  - Education
---

# AcademicTermPolicyRule

Represents a junction between Academic Term and Expression Set objects where an expression set is used as a policy rule for the academic term. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicTermId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The parent Academic Term associated with the Policy Rule.

    This field is a relationship field.

-   **Relationship Name**: AcademicTerm
-   **Relationship Type**: Master-detail
-   **Refers To**: AcademicTerm (the master object)

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The ISO code for the currency associated with the Academic Term Policy Rule.
-   **Default value**: `USD`
-   **Possible values**:

    -   `GBP`—British Pound
    -   `USD`—U.S. Dollar

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the Academic Term Policy Rule.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the Academic Term Policy Rule.

### PolicyRuleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Expression Set that's used as the policy rule for the associated Academic Term.

    This field is a relationship field.

-   **Relationship Name**: PolicyRule
-   **Refers To**: ExpressionSet

### UsageType

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Restricted picklist, Sort
-   **Description**: Specifies the usage type of the Academic Term Policy Rule.
-   **Default value**: `Bre`
-   **Possible values**:

    -   `Bre`
    -   `FinancialServicesCloud`
    -   `FulfillmentCondition`
    -   `GpaCalculation`
    -   `ProductCategoryQualification`
    -   `ProductQualification`
    -   `Program`
    -   `RecordAlert`
    -   `StudentInformationSystem`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AcademicTermPolicyRuleHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

