---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce1e82b4b789f3aabf37b4ecd9d0dfc0c90162e4d02ce203bc0c676ab9fa79b3
title: ReminderDefinitionChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/scheduled-reminders/sforce-api-objects-reminderdefinitionchannel.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-reminderdefinitionchannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffea542d48e99ab1b8d167ac0937a553d3a5a7bb2bfc02e59faa0c88ca519ad0
products:
  - Industry Solutions
---

# ReminderDefinitionChannel

Represents the channel that's used to send the reminder. This object is available in API version 60.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Content

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The content of the template that's used for the reminder. The template can be a customized or standard template.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` field isn’t null, the user accessed this record or list view indirectly.

### MessagingChannelId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the messaging channel that's used to send the reminder. This field is available in API version 61.0 and later.

  This field is a relationship field.

- **Relationship Name**: MessagingChannel
- **Refers To**: MessagingChannel

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the Reminder Definition Channel.

### RelatedTemplateId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The template that's used for the reminder.

  This field is a relationship field.

- **Relationship Name**: RelatedTemplate
- **Relationship Type**: Lookup
- **Refers To**: EmailTemplate

### ReminderDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The reminder definition that's used to schedule the reminder.

  This field is a relationship field.

- **Relationship Name**: ReminderDefinition
- **Relationship Type**: Master-detail
- **Refers To**: ReminderDefinition (the master object)

### SentFrom

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The identifier of the sender of the reminder.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the type of channel that's used to distribute the reminder.
- **Possible values**:

  - `Custom`
  - `Email`
  - `Facebook`
  - `Sms`—SMS
  - `Whatsapp`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ReminderDefinitionChannelHistory](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
