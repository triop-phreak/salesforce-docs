---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3864ee844beea6e60df03b4918328a7a016ba7c660bcc9c431cb4f14bdc6298b
title: HistoryRetentionJob
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/field-history-retention/guides/field-history-retention/field-history-tooling-api-objects-historyretentionjob.md
canonical_url: https://developer.salesforce.com/docs/platform/field-history-retention/guide/field-history-tooling-api-objects-historyretentionjob.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8846890f5d32960728351adb831a7d4204b4f373e0be2721f7c6a33e6039bf96
products:
  - Security
---

# HistoryRetentionJob

Represents the body of retained data from the archive, and the status of the archived data. Available in API version 29.0 or later.

## Supported SOAP API Calls

describeSObjects(), query()

## Supported REST API HTTP Methods

`GET`

## Fields

### DurationSeconds

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: How many seconds the field history retention job took to complete (whether successful or not).

### HistoryType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The object type that contains the field history that you retained. For custom objects, use the object name.
-   **Possible values**:

    -   `Account`
    -   `Case`
    -   `Contact`
    -   `Leads`
    -   `Opportunity`

### NumberOfRowsRetained

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The number of field history rows that a field history retention job has retained.

### RetainOlderThanDate

-   **Type**: dateTime
-   **Properties**: Filter, Sort
-   **Description**: The date and time before which all field history data was retained.

### StartDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The start date of the field history retention job.

### Status

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Provides the status of the field history retention job. By default, field history tracking copies data to the archive, leaving a duplicate of the archived data in Salesforce. You can delete data from Salesforce manually after it's archived.
-   **Possible values**:

    -   `CopyScheduled`
    -   `CopyRunning`
    -   `CopySucceeded`
    -   `CopyFailed`
    -   `CopyKilled`
    -   `NothingToArchive`
    -   `DeleteScheduled`
    -   `DeleteRunning`
    -   `DeleteSucceeded`
    -   `DeleteFailed`
    -   `DeleteKilled`

