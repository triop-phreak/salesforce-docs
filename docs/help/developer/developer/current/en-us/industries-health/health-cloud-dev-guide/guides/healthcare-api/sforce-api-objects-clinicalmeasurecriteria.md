---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0280703b0526c46a63fd8051742fb0c2474391d2d9cfb11b96f0bb281a2fad16
title: ClinicalMeasureCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-clinicalmeasurecriteria.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-clinicalmeasurecriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de89ebd768552b7d69b7e0289de5284ac14ab4f94da543f5bf56280b13b132c0
products:
  - Health
---

# ClinicalMeasureCriteria

Represents a computable criteria of a health-related measure. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AggregateMethodType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The aggregation method used for a measure score.
-   **Possible values**:

    -   `Average`
    -   `Count`
    -   `Maximum`
    -   `Median`
    -   `Minimum`
    -   `Sum`

### CriteriaCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique code of the criteria.

    This field is a polymorphic relationship field.

-   **Relationship Name**: CriteriaCode
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSet, CodeSetBundle

### CriteriaExpression

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The expression used to define the criteria.

### CriteriaType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of criteria that the measure checks for.
-   **Possible values**:

    -   `PopulationCriteria`—Population Criteria
    -   `StratifierCriteria`—Stratifier Criteria
    -   `StratifierCriteriaComponent`—Stratifier Criteria Component
    -   `SupplementalData`—Supplemental Data

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the criteria.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed the record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the clinical measure criteria.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ParentCriteriaId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The associated parent criteria record.

    This field is a relationship field.

-   **Relationship Name**: ParentCriteria
-   **Relationship Type**: Lookup
-   **Refers To**: ClinicalMeasureCriteria

### ReferenceRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The reference record of the object that is associated with the criteria.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ReferenceRecord
-   **Relationship Type**: Lookup
-   **Refers To**: ClinicalMeasure, ClinicalMeasureCriteriaGrp

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ClinicalMeasureCriteriaFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [ClinicalMeasureCriteriaHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [ClinicalMeasureCriteriaShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

