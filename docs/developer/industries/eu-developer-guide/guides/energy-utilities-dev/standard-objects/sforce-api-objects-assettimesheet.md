---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de05f8108137ef075d3f2110ed34e03b72580f669a2f46180ff9a748fbaf6dd1
title: AssetTimesheet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-assettimesheet.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-assettimesheet.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06987f89b32339587754373a749b7cbaf3e6b9e226a80c0d12fbea60654382be
products:
  - Energy and Utilities
---

# AssetTimesheet

Represents a junction between an asset and a time sheet or time sheet entry that records all vehicles and heavy equipment used by a technician during a job. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Asset

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Specifies the asset used to complete a time sheet or a time sheet entry. This field is a relationship field.
-   **Relationship Name**: Asset
-   **Refers To**: Asset

### TimeSheetEntry

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the time sheet entry associated with the asset. This field is a relationship field.
-   **Relationship Name**: TimeSheetEntry
-   **Refers To**: TimeSheetEntry

### TimeSheet

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the time sheet associated with the asset. This field is a relationship field.
-   **Relationship Name**: TimeSheet
-   **Refers To**: TimeSheet

