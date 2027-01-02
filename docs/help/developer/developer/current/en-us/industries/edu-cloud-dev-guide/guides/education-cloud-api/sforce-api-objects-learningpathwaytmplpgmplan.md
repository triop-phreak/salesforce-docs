---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8502d1d6a94f33bcd2140912b6694c28f6e5236657d8f9d45b1ca063603f96d1
title: LearningPathwayTmplPgmPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-learningpathwaytmplpgmplan.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningpathwaytmplpgmplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efdf45f22ef53a90b5844eb89d547ac7f4c06e1f10383d84a5dcbb4c35a31aa5
products:
  - Education
---

# LearningPathwayTmplPgmPlan

Represents a junction between Learning Program Plan and Learning Pathway Template objects. This object is available in API version 61.0 and later.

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

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### LearningPathwayTemplateId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Learning Pathway Template associated with the Learning Program Plan.

    This field is a relationship field.

-   **Relationship Name**: LearningPathwayTemplate
-   **Relationship Type**: Master-detail
-   **Refers To**: LearningPathwayTemplate (the master object)

### LearningProgramPlanId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Learning Program Plan associated with the Learning Pathway Template.

    This field is a relationship field.

-   **Relationship Name**: LearningProgramPlan
-   **Relationship Type**: Lookup
-   **Refers To**: LearningProgramPlan

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the Learning Pathway Template Program Plan.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LearningPathwayTmplPgmPlanHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

