---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cdb59e2841fef6a6df2412979a1cb802d58e2a5217077a20302250d2f1d7f98d
title: ObjectDataImport
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-objectdataimport.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-objectdataimport.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2389d2aa522984933379ca98ab3c3a0b5cb26a78121728c8163e14216069d9d4
products:
  - Salesforce Platform
---
# ObjectDataImport

Represents the data import status of one or more object records.

## Version

Introduced in API version 56.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### EndDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time (in UTC) when the data import finished.

### FileName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Optional. If the data import was from a comma-delimited file (CSV), the name of the file. The maximum length is 120 characters.

### ObjectDataImportNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-generated number identifying the data import.

### PrimaryObject

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The name of the primary object being imported. For example, Lead. This value is usually provided programmatically. The maximum length is 120 characters.

### Result

- **Type:** textarea
- **Properties:** Filter, Nillable
- **Description:** The JSON response of the data object import result, including error messages.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The processing status of the data object import.
- **Possible values:**
  - **Completed** — Completed
  - **In Progress** — In Progress

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of data import, such as from a comma-delimited file or through a connector.
- **Possible values:**
  - **CSV Async** — CSV Async
  - **CSV Sync** — CSV Sync
  - **External Record Import** — External Record Import — A record imported or updated by Partner Connect between a partner and vendor system. To see this field, enable Partner Connect. See [Set Up Partner Connect as a Partner](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_partner_parent.htm&type=5) in Salesforce Help. Available in API version 62.0 and later.
  - **One time Connector** — One time Connector

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ObjectDataImportChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [ObjectDataImportOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ObjectDataImportShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

