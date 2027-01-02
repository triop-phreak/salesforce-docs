---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53e245eb351a93ec96c1d56a2b285922b648b0aeb3f17ad9dfae159082f04287
title: MigratedEmail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-migratedemail.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-migratedemail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a97b5075067dd1283e578401f31ea6212256324af09d627fa8ae17d8f13650e7
products:
  - Salesforce Platform
---
# MigratedEmail

For internal use only.

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActnCadStepTrkrIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0

### AssociatedEntityList

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### CcAddress

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### DisassociatedEntityList

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### EmailMessageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** EmailMessage
- **Relationship type:** relationship
- **Refers to:** [EmailMessage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailmessage.html)

### FromAddress

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Headers

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### HtmlBody

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### InsightInfo

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### IsHeaderOnlyCapture

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### IsTextBodyTruncated

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### IsTracked

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 65.0
- **Default value:** false

### LastOpenedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### MatchingAttempts

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### MatchingError

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### MatchingStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### MessageDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### MessageIdentifier

- **Type:** string
- **Properties:** Create, Filter, idLookup, Nillable, Sort, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the Migrated Email.

### OriginationDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### PartitionNumber

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Subject

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### TextBody

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### ThreadIdentifier

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update

### ToAddress

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### TraceIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### UnifiedActivityIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

