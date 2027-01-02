---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94319672c5b3fee36dcbaf9360e5c8e54efcab31c6831be1e7ed69e36e76c7d7
title: HistoryRetentionJob
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-historyretentionjob.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-historyretentionjob.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4888c84a6dc1284d2a86a4ab9d388288490c99421aeac27cc783f03b7213279e
products:
  - Salesforce Platform
---
# HistoryRetentionJob

Represents the body of retained data from the archive, and the status of the archived data.

## Version

Introduced in API version 29.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Fields

### HistoryType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The object type that contains the field history that you retained. Valid values for standard objects are:

For custom objects, use the object name.

### RetainOlderThanDate

- **Type:** datetime
- **Properties:** Filter, Sort
- **Description:** The date and time before which all field history data was retained.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Provides the status of the field history retention job. By default, field history tracking copies data to the archive, leaving a duplicate of the archived data in Salesforce. You can delete data from Salesforce manually after it's archived.

Status can include:
- **Possible values:**
  - **CopyScheduled** — CopyScheduled
  - **CopyRunning** — CopyRunning
  - **CopySucceeded** — CopySucceeded
  - **CopyFailed** — CopyFailed
  - **CopyKilled** — CopyKilled
  - **NothingToArchive** — NothingToArchive
  - **NothingToDelete** — NothingToDelete
  - **DeleteScheduled** — DeleteScheduled
  - **DeleteRunning** — DeleteRunning
  - **DeleteSucceeded** — DeleteSucceeded
  - **DeleteFailed** — DeleteFailed
  - **DeleteKilled** — DeleteKilled

### NumberOfRowsRetained

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of field history rows that a field history retention job has retained.

### DurationSeconds

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** How many seconds the field history retention job took to complete (whether successful or not).

