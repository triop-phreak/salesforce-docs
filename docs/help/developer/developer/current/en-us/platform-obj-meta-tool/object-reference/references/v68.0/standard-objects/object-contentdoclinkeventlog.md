---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d96ffff2d02c5a543a7781b06fc6b2f524757c563147b60bf5630a89f23a96d5
title: ContentDocLinkEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-contentdoclinkeventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdoclinkeventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5fa0b6cdfa386c6987239429496342910e482133a97f26887ba6c3de20cd7c3d
products:
  - Salesforce Platform
---
# ContentDocLinkEventLog

Content Document Link events contain sharing information for content documents.

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### DocumentIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the document that’s being shared.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same REQUEST_ID.

### SharedWithObjectIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Who the document was shared with.

### SharingOperation

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of sharing operation on the document.

### SharingPermission

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** What permissions the document was shared with.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT.

For example: `20130715233322.670`.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the user who’s using Salesforce services through the UI or the API.

For example: `00530000009M943`

