---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22154bd9e40fb2ed86bc66908f9217b2647004035371befc0826008a7c8226f9
title: CustExpIntlTransfSetup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-custexpintltransfsetup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-custexpintltransfsetup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9bc68a745371efd681a300ff0ed7e97c45b9dbb6d1884b69f68d0dcbc85786c1
products:
  - Salesforce Platform
---

# CustExpIntlTransfSetup

Stores information for different data sources that are processed for customer insights.

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### DataSourceChannelName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the associated communication channel, such as Web, Email, Chat, or Voice.

### DataSourceChannelType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Specifies the channel type as standard or custom.

The default value is `Standard`.
- **Possible values:**
  - **Custom** — Custom
  - **Standard** — Standard (default)
- **Default value:** Standard

### IsDataProcessingPaused

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether data processing for the channel is temporarily paused (`true`). Use this field to control channel operations without deactivating the channel.

The default value is `false`.
- **Default value:** false

### IsEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the channel is active for processing data (`true`).

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Customer Experience Intelligence Transformer Setup record.

### ProcessingStartDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date to start processing data in the specified communication channel.

