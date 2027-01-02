---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f3d0424806252f4e74f487a844a3e73d7a3ff1bf339ab795c8c8860f1be83df
title: RegulatoryCodeUse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-regulatorycodeuse.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-regulatorycodeuse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35568d095c3eb1207feafbbb934a6c391e131d7b4854b1dd5a38b89db4ad5753
products:
  - Public Sector
---

# RegulatoryCodeUse

Represents a junction between a set of assessment questions and the regulatory code associated with them. This object is available in API version 55.0 and later.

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
-   **Description**: The name of the regulatory code use record.

### ReferenceObjectId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The record that's related to the regulatory code use record.

    This is a relationship field.

-   **Relationship Name**: ReferenceObject
-   **Relationship Type**: Lookup
-   **Refers To**: AssessmentQuestionVersion

### RegulatoryCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The regulatory code that’s associated with the assessment question version.

    This is a relationship field.

-   **Relationship Name**: RegulatoryCode
-   **Relationship Type**: Lookup
-   **Refers To**: RegulatoryCode
