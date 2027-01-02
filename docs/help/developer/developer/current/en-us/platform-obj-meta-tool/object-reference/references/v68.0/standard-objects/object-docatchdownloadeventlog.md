---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c659fe7eb2c9ce277384e06c151ea3c6225e9e997748af05413dc9d7cd3d2397
title: DocAtchDownloadEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-docatchdownloadeventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-docatchdownloadeventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5dee4ec9876c1394bf4c1cd3bf5b1987c20877e2b5cf7da5dec43d88c2f9221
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

