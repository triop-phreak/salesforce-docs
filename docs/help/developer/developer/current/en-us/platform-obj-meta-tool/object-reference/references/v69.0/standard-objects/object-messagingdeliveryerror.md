---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e68e6dd45e16c939029396412401202f2eb64e4b4f3d147834d93fad20ab3c2f
title: MessagingDeliveryError
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-messagingdeliveryerror.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingdeliveryerror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3b5ed4466d4448a636d98dadc41d19d64d50b6908a3be084c3984f9d2a2ae52
products:
  - Salesforce Platform
---
# MessagingDeliveryError

Represents a log of triggered outbound failures to verify when a triggered outbound has failed.

## Version

Introduced in API version 44.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CorrelationIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 46.0

### DestinationPhoneNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The recipient of the phone call.

### FailureReason

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The provided reason for why the message failed.

### FlowEntity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The entity that triggered the flow to send the message.

### FlowVersionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** FlowVersion
- **Relationship type:** relationship
- **Refers to:** InteractionDefinitionVersion

### FullMessage

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Plain error text.

### MessagingChannelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the [MessagingChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannel.md).

This is a relationship field.
- **Relationship name:** MessagingChannel
- **Relationship type:** relationship
- **Refers to:** [MessagingChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannel.html)

### MessagingEndUserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Identifier for the Messaging user.

This is a relationship field.
- **Relationship name:** MessagingEndUser
- **Relationship type:** relationship
- **Refers to:** [MessagingEndUser](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingenduser.html)

### MessagingTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the Messaging template used.

This is a relationship field.
- **Relationship name:** MessagingTemplate
- **Relationship type:** relationship
- **Refers to:** [MessagingTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingtemplate.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the error. Maximum length is 80 characters.

### Type

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The kind of event that occurred. Possible values include:
- **Possible values:**
  - **Error** — Error
  - **Warning** — Warning

