---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 652345bdc1ed48d7e48ed358f7911a1abb7f9dd93c8947ea8ae9992dd7001104
title: AttachmentEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-attachmenteventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attachmenteventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cfb27289a812390bc906c4044afc5dca7cedbb67d68ae7cbf110ff76829f8c7b
products:
  - Salesforce Platform
---

# AttachmentEventLog

Attachment event logs contain information about attachments.

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### AttachmentIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the attachment.

### ContentType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The content type of the attachment.

### IsPrivateOn

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Whether the attachment is flagged as private or not.

The default value is `false`.
- **Default value:** false

### OperationType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The operation type of the attachment.

### ParentIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the parent object of the attachment. For example, `a07EE00001LgsUH`

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same REQUEST_ID.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT. For example, `2020-01-20T19:12:26.965Z`. Milliseconds are the most granular setting.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the user who’s using Salesforce services through the UI or the API. For example: `00530000009M943`.

