---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6b2fcaf54108da22938136a4f92110ec34fb766b7e844cef56ecddd0047da3e
title: LearningRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-learningrule.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8de0247f0a37d4225cad77b5b3f4ab152f2e4b542536574f15c23e4d5ee6aed5
products:
  - Education
---

# LearningRule

Represents a junction between the Learning and Rule (Expression Set) objects for an extensible rule on a learning. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The ISO code for the currency.
-   **Default value**: `USD`
-   **Possible values**:

    -   `GBP`—British Pound
    -   `USD`—U.S. Dollar

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the Learning Rule.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### LearningId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent Learning related to the Learning Rule.

    This field is a relationship field.

-   **Relationship Name**: Learning
-   **Relationship Type**: Master-detail
-   **Refers To**: Learning (the master object)

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the Learning Rule.

### RuleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Rule (expression set) related to the Learning Rule.

    This field is a relationship field.

-   **Relationship Name**: Rule
-   **Refers To**: ExpressionSet

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of the Learning Rule.
-   **Possible values**:

    -   `Co-requisite`
    -   `Linked Course`
    -   `Prerequisite`
    -   `Prerequisite or Co-requisite`
    -   `Recommended`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LearningRuleHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

