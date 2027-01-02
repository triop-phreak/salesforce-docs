---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08ed5107dfa59a79ac88e13189f27deb12ee4d51b34fe0ab4fc4ada5233088fa
title: CareGapCriteriaResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-caregapcriteriaresult.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-caregapcriteriaresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90db4bd1e059ccc461e226cf02044288933cfe35da1a3e0661852168a3e092a0
products:
  - Health
---

# CareGapCriteriaResult

Represents the result of an evaluated clinical measure criteria. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CareGapId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The associated care gap that is being evaluated.

    This field is a relationship field.

-   **Relationship Name**: CareGap
-   **Relationship Type**: Lookup
-   **Refers To**: CareGap

### ClinicalMeasureCriteriaId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The associated measure criteria that the care gap is evaluated against.

    This field is a relationship field.

-   **Relationship Name**: ClinicalMeasureCriteria
-   **Relationship Type**: Lookup
-   **Refers To**: ClinicalMeasureCriteria

### EvaluatedCriteriaResult

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The result of the evaluated criteria.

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
-   **Description**: The name of the care gap criteria result.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CareGapCriteriaResultHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

