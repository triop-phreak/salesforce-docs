---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0070bbd435e935d0bb2cda145fbd8fe17526b9a9ccf9d5d6c29577895b8dfc14
title: SenderEmailAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-senderemailaddress.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-senderemailaddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da04a102f81ff12c0548942ba607e3ba264d21549be430941af1ca793df04f5b
products:
  - Salesforce Platform
---
# SenderEmailAddress

Represents a From address in a marketing email.

## Version

Introduced in API version 63.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AutoReplyMessage

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 66.0

### DisplayName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A descriptive name that makes the sender email address easier to identify.

### EmailDomainKeyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique system ID of the domain associated with the sender email address.

This field is a relationship field.
- **Relationship name:** EmailDomainKey
- **Relationship type:** relationship
- **Refers to:** [EmailDomainKey](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emaildomainkey.html)

### FwdEmailAddress

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0

### IncomingMessagingSettingCode

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 66.0
- **Default value:** 0

### IsAgentConversationalActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 66.0
- **Default value:** false

### IsAutoReplyEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 66.0
- **Default value:** false

### IsMceShared

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 68.0
- **Default value:** false

### IsOutboundMessagingActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 66.0
- **Default value:** false

### MessagingChannelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Relationship name:** MessagingChannel
- **Relationship type:** relationship
- **Refers to:** [MessagingChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannel.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A unique identifier for the sender email address.

### SendDefinitionKey

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0

### Username

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The part of the email address that comes before the @ symbol.

