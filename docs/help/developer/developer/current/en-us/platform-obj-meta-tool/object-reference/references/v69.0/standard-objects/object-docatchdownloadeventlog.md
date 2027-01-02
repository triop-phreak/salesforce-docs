---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bbf35b12d08bb5093d6b6bb5e4e308fd54cb9dcffc1eaae68cd0009887584dd
title: DocAtchDownloadEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-docatchdownloadeventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-docatchdownloadeventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: edbefa0a4a3853f1339cca2906837e545ea160774cb32f78d3055a550d1a5e10
products:
  - Salesforce Platform
---

# DocAtchDownloadEventLog

Document Attachment Downloads events contain details of document and attachment downloads.

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### FileType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of the file or attachment.

### ObjectIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the object that’s associated with the document or attachment.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same REQUEST_ID..

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the user who’s using Salesforce services through the UI or the API.

For example: `00530000009M943`

