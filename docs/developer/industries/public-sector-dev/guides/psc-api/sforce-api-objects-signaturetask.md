---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ff66ee312dfdfb3ef15661e63cfa9dfef421c20dd6d863dd1a12509c76c90ed
title: SignatureTask
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-signaturetask.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-signaturetask.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b3930e7d7b9a75b4f6f914bb3da6eb4ccdffae07c53fd3b7687db24c99d9798
products:
  - Public Sector
---

# SignatureTask

Represents the signature-related information that a visitor captures as part of a visit. This object is available in API version 50.0 and later.



## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Description of the signature task.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the signature task.

### ParentTaskId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The assessment task that is associated with the signature task.

