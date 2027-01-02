---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a28a049ded951600f877e922e7674f0ba81242bf8bbfb6e7993a3edaa532f669
title: ScheduledReminder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/scheduled-reminders/sforce-api-objects-scheduledreminder.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-scheduledreminder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24bbaef56a698d8ceeb5fb6b4ba383e140d7396738085820b46162ca2c891213
products:
  - Industry Solutions
---

# ScheduledReminder

Represents information about the reminder schedule. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Fields

### RelatedRecord

- **Type**: string
- **Properties**: Create, Filter, Sort
- **Description**: The record in an object for which the reminder is scheduled.

### ReminderDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Sort
- **Description**: The reminder criteria that's associated with the schedule.

  This field is a relationship field.

- **Relationship Name**: ReminderDefinition
- **Relationship Type**: Lookup
- **Refers To**: ReminderDefinition

### ScheduledDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Sort
- **Description**: The date when the reminder will be sent.

### UniqueIdentifier

- **Type**: string
- **Properties**: Create, Filter, Sort
- **Description**: The identifier of the reminder schedule.
