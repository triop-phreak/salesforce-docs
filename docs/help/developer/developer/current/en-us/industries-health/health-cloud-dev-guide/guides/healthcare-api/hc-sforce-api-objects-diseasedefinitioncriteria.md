---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95b9e8c3ce3c07488255de5bfa2b983a6e5b173e71a533f7441ba21d992e49bd
title: DiseaseDefinitionCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-sforce-api-objects-diseasedefinitioncriteria.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-sforce-api-objects-diseasedefinitioncriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 704d209c96fc803ae42631cc43e6b59aa8328732f0b085c578deabaeb53c11bc
products:
  - Health
---

# DiseaseDefinitionCriteria

Represents disease definition criteria, such as clinical, laboratory, and epidemiologic linkage used to diagnose diseases. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the disease definition criteria.

### DiseaseDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The disease definition associated with the disease definition criteria.

    This field is a relationship field.

-   **Relationship Name**: DiseaseDefinition
-   **Relationship Type**: Master-detail
-   **Refers To**: DiseaseDefinition (the master object)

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
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the disease definition criteria.

### ParentCriteriaId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The parent criteria associated with disease definition criteria.

    This field is a relationship field.

-   **Relationship Name**: ParentCriteria
-   **Refers To**: DiseaseDefinitionCriteria

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of the disease definition criteria.
-   **Possible values**:

    -   `Case Classification`
    -   `Clinical`
    -   `Laboratory`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DiseaseDefinitionCriteriaChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [DiseaseDefinitionCriteriaHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

