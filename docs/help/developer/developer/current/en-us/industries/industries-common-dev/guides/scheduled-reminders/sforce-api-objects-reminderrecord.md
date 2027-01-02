---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3d74bb0fc4837bd06f0df909775c4325e93c5be9dd4f1174caef75854609614
title: ReminderRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/scheduled-reminders/sforce-api-objects-reminderrecord.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-reminderrecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de5104b6fdbae1e56ee1f39931d2ba608a5acde0bdfa1d02539390f891922e3d
products:
  - Industry Solutions
---

# ReminderRecord

Represents a reminder that's sent. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Fields

### ChannelType

- **Type**: picklist
- **Properties**: Create, Filter, Restricted picklist, Sort
- **Description**: Specifies the channel that's used to send the reminder.
- **Possible values**:

  - `Custom`
  - `Email`
  - `Facebook`
  - `Sms`—SMS
  - `Whatsapp`

### ErrorMessage

- **Type**: string
- **Properties**: Create, Nillable
- **Description**: The error message when the reminder fails to send.

### LastReminderDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Sort
- **Description**: The date when the reminder is sent.

### ScheduledReminder

- **Type**: string
- **Properties**: Create, Nillable
- **Description**: The reminder criteria that's associated with the distribution.

### Status

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Restricted picklist, Sort
- **Description**: The status of the reminder that's associated with a record.
- **Default value**: `Success`
- **Possible values**:

  - `Failed`
  - `Success`
