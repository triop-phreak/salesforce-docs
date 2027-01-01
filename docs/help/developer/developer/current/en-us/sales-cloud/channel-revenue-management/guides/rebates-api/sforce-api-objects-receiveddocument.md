---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: edd0ec90b9f5299fba16f8ea9532c52c5b7ec60866725618bffb76719ec1a85e
title: ReceivedDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-receiveddocument.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-receiveddocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea978677aabe636ea3d6b2ca70bf5ad2792361a2349284841344bca3086ec5d0
products:
  - Sales Cloud
---

# ReceivedDocument

Allows partners to upload .CSV document. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### FailedRecordsFileId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort, Update
-   **Description**: Lookup to the error file.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the received document.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Current stage of processing.
-   **Possible values**:

    -   `APPROVED`—Approved
    -   `ARCHIVED`—Archived
    -   `DRAFT`—Draft
    -   `IN_REVIEW`—In Review
    -   `OBSOLETE`—Obsolete
    -   `SUBMITTED`—Submitted
    -   `SUPERSEDED`—Superseded

### UnprocessedRecordsFileId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort, Update
-   **Description**: Lookup to the skipped file.

