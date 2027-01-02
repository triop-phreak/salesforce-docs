---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93a36ff4bdce217de6b4e2679545e817e82c30da24969d8358145236b7ecadf5
title: StagedEmail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-stagedemail.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-stagedemail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4b7736db2b3f220ceb6993a22d33daeec87e61daf95d3791efc3f2b4e265541
products:
  - Salesforce Platform
---
# StagedEmail

For internal use only.

## Version

Introduced in API version 63.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CcAddress

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### EmailMessageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** EmailMessage
- **Relationship type:** relationship
- **Refers to:** [EmailMessage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailmessage.html)

### EmailMessageSaveDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### FromAddress

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Headers

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### HtmlBody

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### IsFromVerifier

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 66.0

### IsHeaderOnlyCapture

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### IsTextBodyTruncated

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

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
- **Description:** The name of the Staged Email.

### OriginationDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### PublisherType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### ReplyToEmailMessageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** ReplyToEmailMessage
- **Relationship type:** relationship
- **Refers to:** [EmailMessage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailmessage.html)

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

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

