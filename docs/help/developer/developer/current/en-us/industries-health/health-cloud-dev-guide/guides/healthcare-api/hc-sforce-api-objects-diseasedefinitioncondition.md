---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c1446a24bc7e974f1b93500bd46a2af26460f16e2356660a3d3beb2a7800f3c
title: DiseaseDefinitionCondition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-sforce-api-objects-diseasedefinitioncondition.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-sforce-api-objects-diseasedefinitioncondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0acb0bbc14584233cfecaaf710c8f630b444ca6193376f68265aab1d0c43e75
products:
  - Health
---

# DiseaseDefinitionCondition

Represents a condition for disease definition criteria. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ConditionMatchRequirement

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the level of strictness required when matching the criteria condition.
-   **Default value**: `Sufficient`
-   **Possible values**:

    -   `Necessary`
    -   `Sufficient`
    -   `Supportive`

### Description

-   **Type**: textarea
-   **Properties**: Create, Update
-   **Description**: The description of the disease definition criteria condition.

### DiseaseDefinitionCriteriaId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The disease definition criteria associated with the disease definition criteria condition.

    This field is a relationship field.

-   **Relationship Name**: DiseaseDefinitionCriteria
-   **Relationship Type**: Master-detail
-   **Refers To**: DiseaseDefinitionCriteria (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the disease definition criteria condition.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DiseaseDefinitionConditionChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [DiseaseDefinitionConditionHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

