---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c99e3b6f7fcaf39a694a1b63f8d456e5e38f8f0a5ad1c2e25e7de26d2bf4371
title: MailmergeTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-mailmergetemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mailmergetemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e77fff411261a2200854c8d8816a58d5295bcd80046b4d4950f75efc1722147
products:
  - Salesforce Platform
---
# MailmergeTemplate

Represents a mail merge template (a Microsoft Word document) used for performing mail merges for your organization.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- - All users can view this object, but you need the “Customize Application” permission to modify it.
- Customer Portal users can’t access this object.

## Fields

### Body

- **Type:** base64
- **Properties:** Create
- **Description:** Required. Microsoft Word document to use as a mail merge template. Due to limitations with Microsoft Word mail merge templates, your client application can specify the Body field when creating these records, but not when updating them. Limit: 5 MB.

### BodyLength

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Length of the Microsoft Word document.

### Category

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 10.0
- **Description:** The type of document template. The default value is `Document`.
- **Possible values:**
  - **Document** — Document
  - **Envelope** — Envelope
  - **Label** — Label

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. Text description of this mail merge template. Limit: 255 characters.

### Filename

- **Type:** string
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. File name of the Microsoft Word document that was uploaded as a mail merge template. Limit: 255 characters in length.

### LastUsedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Date and time when this MailmergeTemplate was last used.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. Name of this mail merge template.

### SecurityOptionsAttachmentHasFlash

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Required. True if Flash Injection was detected in the attachment.

### SecurityOptionsAttachmentHasXSSThreat

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Required. True if a cross site scripting threat was detected in the attachment.

### SecurityOptionsAttachmentScannedForXSS

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Required. True if the attachment has been scanned for a cross site scripting threat.

### SecurityOptionsAttachmentScannedforFlash

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Required. True if the attachment has been scanned for Flash Injection.

## Usage

Use this object to manage mail merge templates for your organization.

