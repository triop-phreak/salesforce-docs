---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25c96627093b9e7f7eca8b7294b953d80d178ab4e66d3914c606f0610b3f52b1
title: LearningPathwayTemplateItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-learningpathwaytemplateitem.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningpathwaytemplateitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ad7686093552ec32089827df390f96f045a768d2797737874165e50f8d4726e
products:
  - Education
---

# LearningPathwayTemplateItem

Represents a requirement with completion details in the Learning Pathway Template. This object is available in API version 61.0 and later.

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

### Duration

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The allocated length of time for the Learning Pathway Template Item.

### DurationUnit

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the unit of measurement for the duration.
-   **Possible values**:

    -   `Clock Hours`
    -   `Continuing Education Units`
    -   `Credit Hours`
    -   `No Credit`
    -   `Other`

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
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Learning associated with the Learning Pathway Template Item.

    This field is a relationship field.

-   **Relationship Name**: Learning
-   **Relationship Type**: Lookup
-   **Refers To**: Learning

### LearningPathwayTemplateId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Learning Pathway Template that contains the Learning Pathway Template Item.

    This field is a relationship field.

-   **Relationship Name**: LearningPathwayTemplate
-   **Relationship Type**: Master-detail
-   **Refers To**: LearningPathwayTemplate (the master object)

### LearningProgramPlanRequirementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Learning Program Plan Requirement that's fulfilled by the the Learning Pathway Template Item.

    This field is a relationship field.

-   **Relationship Name**: LearningProgramPlanRequirement
-   **Relationship Type**: Lookup
-   **Refers To**: LearningProgramPlanRqmt

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the Learning Pathway Template Item.

### Season

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the season in which the Learning Pathway Template Item is taken.
-   **Possible values**:

    -   `Fall`
    -   `Spring`
    -   `Summer`
    -   `Winter`

### SequenceNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The display position of the Learning Pathway Template Item.

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of Learning Pathway Template Item.
-   **Possible values**:

    -   `Requirement`
    -   `RequirementPlaceholder`—Requirement Placeholder
    -   `SeasonPlaceholder`—Season Placeholder
    -   `YearPlaceholder`—Year Placeholder

### Year

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the year in which the Learning Pathway Template Item is taken.
-   **Possible values**:

    -   `Year 1`
    -   `Year 2`
    -   `Year 3`
    -   `Year 4`
    -   `Year 5`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LearningPathwayTemplateItemHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

