---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d78f94f84c06bf060b010f621f420f22e4f93d795c1dd8433909605f6280e843
title: DiseaseInvestigationCase
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-sforce-api-objects-diseaseinvestigationcase.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-sforce-api-objects-diseaseinvestigationcase.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 214b7826886583f38e3fb329c01973b9590d51802015fc721722b73ba3a40f56
products:
  - Health
---

# DiseaseInvestigationCase

Represents a junction between a disease investigation and a case. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CaseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The case associated with the disease investigation.

    This field is a relationship field.

-   **Relationship Name**: Case
-   **Refers To**: Case

### DiseaseInvestigationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent disease investigation associated with the case.

    This field is a relationship field.

-   **Relationship Name**: DiseaseInvestigation
-   **Relationship Type**: Master-detail
-   **Refers To**: DiseaseInvestigation (the master object)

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
-   **Description**: Name of the disease investigation case.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DiseaseInvestigationCaseChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [DiseaseInvestigationCaseHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

