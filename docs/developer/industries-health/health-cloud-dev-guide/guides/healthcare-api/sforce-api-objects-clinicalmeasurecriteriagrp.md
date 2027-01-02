---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b741d0af9e35bef80561ebf342d7e1a16c45e7e2eec50e7f89e2f1ee76d32edd
title: ClinicalMeasureCriteriaGrp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-clinicalmeasurecriteriagrp.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-clinicalmeasurecriteriagrp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b706ff82a5c21386037cddca7599baaab0d4f53fb3e290827c5acf7b7758f0c
products:
  - Health
---

# ClinicalMeasureCriteriaGrp

Represents a group of computable criteria for a health-related measure. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ClinicalMeasureId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The clinical measure that the criteria group belongs to.

    This field is a relationship field.

-   **Relationship Name**: ClinicalMeasure
-   **Relationship Type**: Lookup
-   **Refers To**: ClinicalMeasure

### CriteriaGroupCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique code associated with the clinical measure criteria group.

    This field is a polymorphic relationship field.

-   **Relationship Name**: CriteriaGroupCode
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSet, CodeSetBundle

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the clinical measure criteria group.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed the record.

### MeasureType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the measure type the criteria group belongs to based on what the measure calculates.
-   **Possible values**:

    -   `Composite`
    -   `Outcome`
    -   `Patient-Reported-Outcome`
    -   `Process`
    -   `Structure`

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the clinical measure criteria group.

### PopulationBasisTypeCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the population basis type for a measure the criteria group belongs to, when the basis is different from the subject.

    This field is a relationship field.

-   **Relationship Name**: PopulationBasisTypeCode
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSet

### ProgramName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The program used for calculating the measure that the criteria group belongs to.

### ProgramType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of program used for calculating the measure that the criteria group belongs to.
-   **Possible values**:

    -   `Apex Class`
    -   `Expression Set`
    -   `Flow`
    -   `OmniStudio Integration Procedure`

### ScoreAggregationMethod

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A description of the method used to combine the different measure scores of each population into one aggregated result.

### ScoreImprovementIndication

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies whether an increase or decrease in score is the preferred result for the measure that the criteria group belongs to.
-   **Possible values**:

    -   `Decrease`
    -   `Increase`

### ScoringType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The scoring type used for calculating the measure the criteria group belongs to.
-   **Possible values**:

    -   `Cohort`
    -   `Continuous-Variable`
    -   `Proportion`
    -   `Ratio`

### ScoringUnitId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the expected unit of measure for the measure score when the unit can't be inferred from the measure logic.

    This field is a relationship field.

-   **Relationship Name**: ScoringUnit
-   **Relationship Type**: Lookup
-   **Refers To**: UnitOfMeasure

### SubjectCategory

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the subject category of the measure that the criteria group belongs to.
-   **Possible values**:

    -   `Device`
    -   `Location`
    -   `Organization`
    -   `Patient`
    -   `Practitioner`
    -   `Related Person`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ClinicalMeasureCriteriaGrpFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [ClinicalMeasureCriteriaGrpHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

