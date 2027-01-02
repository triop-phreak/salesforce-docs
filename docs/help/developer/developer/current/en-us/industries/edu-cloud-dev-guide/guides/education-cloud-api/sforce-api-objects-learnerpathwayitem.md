---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 558fd111ad7b5ed1bc7a025234d8e825e7278ebcab8b4d42d9e68f6e7c8cae15
title: LearnerPathwayItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-learnerpathwayitem.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learnerpathwayitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09cfcee67483fd59e21391dd7379d58ecddb717c987f6d8fcd1932cf447496af
products:
  - Education
---

# LearnerPathwayItem

Represents a requirement with completion details in the Learner Pathway. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicSessionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Academic Session in which the Learner Pathway Item is taken.

    This field is a relationship field.

-   **Relationship Name**: AcademicSession
-   **Relationship Type**: Lookup
-   **Refers To**: AcademicSession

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
-   **Description**: The allocated length of time for the Learner Pathway Item.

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

### LearnerPathwayId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Learner Pathway that contains the Learner Pathway Item.

    This field is a relationship field.

-   **Relationship Name**: LearnerPathway
-   **Relationship Type**: Master-detail
-   **Refers To**: LearnerPathway (the master object)

### LearnerProgramRequirementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Learner Program Requirement that the Learner Pathway Item satisfies.

    This field is a relationship field.

-   **Relationship Name**: LearnerProgramRequirement
-   **Relationship Type**: Lookup
-   **Refers To**: LearnerProgramRequirement

### LearningId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Learning associated with the Learner Pathway Item.

    This field is a relationship field.

-   **Relationship Name**: Learning
-   **Relationship Type**: Lookup
-   **Refers To**: Learning

### LearningPathwayTemplateItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Learning Pathway Template Item from which the Learner Pathway Item was created.

    This field is a relationship field.

-   **Relationship Name**: LearningPathwayTemplateItem
-   **Relationship Type**: Lookup
-   **Refers To**: LearningPathwayTemplateItem

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the Learner Pathway Item.

### Season

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the season in which the Learner Pathway Item is taken.
-   **Possible values**:

    -   `Fall`
    -   `Spring`
    -   `Summer`
    -   `Winter`

### SequenceNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The display position of the Learner Pathway Item.

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of Learner Pathway Item.
-   **Possible values**:

    -   `Requirement`
    -   `RequirementPlaceholder`—Requirement Placeholder
    -   `SeasonPlaceholder`—Season Placeholder
    -   `YearPlaceholder`—Year Placeholder

### Year

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the year in which the Learner Pathway Item is taken.
-   **Possible values**:

    -   `Year 1`
    -   `Year 2`
    -   `Year 3`
    -   `Year 4`
    -   `Year 5`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LearnerPathwayItemHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

