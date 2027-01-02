---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b07c50dc98c93620f6b23ae52f2f70b8151caa524cc26394dfd67ee94fde8c0
title: ContentTransferEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-contenttransfereventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contenttransfereventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49fac44065ddec9feb85b82277a17570335fe703aeae28e3bf8d6ffd9b99d86d
products:
  - Salesforce Platform
---
# ContentTransferEventLog

ContentTransferEventLog stores information about content transfer events, such as downloads, uploads, and previews. This information includes events performed on files and attachments to records.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### DocumentIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the document that’s being shared.

### FilePreviewType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The content type of the file preview.

### FileSize

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The size of rendition being added (bytes).

### FileType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The content type of the file version.

### OperationType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The operation that’s being performed.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.

For example: `3nWgxWbDKWWDIk0FKfF5DV`.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT.

For example: `20130715233322.670`.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 18-character ID of the user who’s using Salesforce services through the UI or the API.

For example: `00530000009M943YAS`

### VersionIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the content version.

