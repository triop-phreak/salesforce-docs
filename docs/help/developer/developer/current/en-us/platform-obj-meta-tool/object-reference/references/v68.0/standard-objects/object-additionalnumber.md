---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb5d81d93211c4303c733a6eff7b9b9bd3231103d7dba41a65e0bc56e5397ddd
title: AdditionalNumber
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-additionalnumber.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-additionalnumber.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 297eaa73eb2a95627db2df255daeaa800808a533c3543cd2bd621a0c4f4faf32
products:
  - Salesforce Platform
---
# AdditionalNumber

Represents an optional additional number for a call center. This additional number is visible in the call center's phone directory.

## Version

Introduced in API version 8.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Customer Portal users can't access this object.

## Fields

### CallCenterId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** System field that contains the ID of the user who created the call center associated with this additional number. If value is null, this additional number is displayed in every call center's phone directory.
- **Relationship name:** CallCenter
- **Relationship type:** relationship
- **Refers to:** [CallCenter](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-callcenter.html)

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the additional number, such as Conference Room B.

Limit: 255 characters.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the additional number.

Limit: 80 characters.

### Phone

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The phone number that corresponds to this additional number.

## Usage

Create an additional number for a call center directory. Use this object if the number is not easily categorized as a User, Contact, Lead, Account, or the other object. Examples include phone queues or conference rooms.

