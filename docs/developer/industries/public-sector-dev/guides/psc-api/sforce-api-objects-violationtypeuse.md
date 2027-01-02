---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29849c11b14639866a43ba9b423569cb240332925341067c1df4dbc75de20054
title: ViolationTypeUse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-violationtypeuse.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-violationtypeuse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 696e9ebeed04976c4eb213a1b44c691f3c1ee961fcb343a000399f8909ccec81
products:
  - Public Sector
---

# ViolationTypeUse

Represents a junction between a set of assessment questions and the violation type associated with them. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the violation type use record.

### ReferenceObjectId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The record associated with violation type use.

    This is a relationship field.

-   **Relationship Name**: ReferenceObject
-   **Relationship Type**: Lookup
-   **Refers To**: AssessmentQuestionVersion

### ViolationTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The violation type associated with the assessment question version.

    This is a relationship field.

-   **Relationship Name**: ViolationType
-   **Relationship Type**: Lookup
-   **Refers To**: ViolationType
