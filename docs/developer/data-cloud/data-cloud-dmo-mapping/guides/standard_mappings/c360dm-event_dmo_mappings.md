---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 831b5490ac0e2b42e4aeeb6f3051d0eeabed1a401f598ce30b38b0d12b6d0ef7
title: Event DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-event_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-event_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74ed2d2ae42ec673e0919714f5f4b852963a8a5126d38821324cd78f2d81056a
products:
  - Data 360
---
# Event DLO Mappings

The Event object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Event](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Event_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Activity DMO Object
The Event DLO is mapped to the [Activity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-activitydmo-dmo.md).


![Mapping diagram for Event DLO to Activity DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Event_to_ActivityDmo_def_v3.svg '{"class": "image-lg"}')
* The Event DLO field **ActivityDateTime** maps to the Activity DMO Object **ActivityDateTime** field.
* The Event DLO field **DataSourceObject** maps to the Activity DMO Object **DataSourceObjectId** field.
* The Event DLO field **CreatedById** maps to the Activity DMO Object **CreatedById** field.
* The Event DLO field **DataSource** maps to the Activity DMO Object **DataSourceId** field.
* The Event DLO field **CreatedDate** maps to the Activity DMO Object **CreatedDate** field.
* The Event DLO field **ActivityType** maps to the Activity DMO Object **ActivityType** field.
* The Event DLO field **Subject** maps to the Activity DMO Object **SubjectText** field.
* The Event DLO field **Id** maps to the Activity DMO Object **Id** field.
* The Event DLO field **Snippet** maps to the Activity DMO Object **SnippetText** field.

## Mappings to the CalendarEvent DMO Object
The Event DLO is mapped to the [CalendarEvent DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-calendareventdmo-dmo.md).


![Mapping diagram for Event DLO to CalendarEvent DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Event_to_CalendarEventDmo_def_v3.svg '{"class": "image-lg"}')
* The Event DLO field **EndDateOnly** maps to the CalendarEvent DMO Object **EndDate** field.
* The Event DLO field **IsGroupEvent** maps to the CalendarEvent DMO Object **IsGroupEvent** field.
* The Event DLO field **ActivityDateOnly** maps to the CalendarEvent DMO Object **ActivityDate** field.
* The Event DLO field **LastModifiedDate** maps to the CalendarEvent DMO Object **LastModifiedDate** field.
* The Event DLO field **IsReminderSet** maps to the CalendarEvent DMO Object **IsReminderSet** field.
* The Event DLO field **Subject** maps to the CalendarEvent DMO Object **NameInterfaceField** field.
* The Event DLO field **IsAllDayEvent** maps to the CalendarEvent DMO Object **IsAllDayEvent** field.
* The Event DLO field **StartDateTime** maps to the CalendarEvent DMO Object **StartDateTime** field.
* The Event DLO field **IsRecurrence2Exception** maps to the CalendarEvent DMO Object **IsException** field.
* The Event DLO field **DataSource** maps to the CalendarEvent DMO Object **DataSourceId** field.
* The Event DLO field **ActivityDateTime** maps to the CalendarEvent DMO Object **ActivityDateTime** field.
* The Event DLO field **IsChild** maps to the CalendarEvent DMO Object **IsChild** field.
* The Event DLO field **CreatedDate** maps to the CalendarEvent DMO Object **CreatedDate** field.
* The Event DLO field **DataSourceObject** maps to the CalendarEvent DMO Object **DataSourceObjectId** field.
* The Event DLO field **ReminderDateTime** maps to the CalendarEvent DMO Object **ReminderDateTime** field.
* The Event DLO field **EndDateTime** maps to the CalendarEvent DMO Object **EndDateTime** field.
* The Event DLO field **DurationInMinutes** maps to the CalendarEvent DMO Object **DurationMinutesQuantity** field.
* The Event DLO field **Location** maps to the CalendarEvent DMO Object **LocationId** field.
* The Event DLO field **ActivityDateOnly** maps to the CalendarEvent DMO Object **DueDate** field.
* The Event DLO field **Id** maps to the CalendarEvent DMO Object **Id** field.
* The Event DLO field **AccountId** maps to the CalendarEvent DMO Object **RelatedAccountId** field.
* The Event DLO field **Description** maps to the CalendarEvent DMO Object **TopicText** field.
* The Event DLO field **OwnerId** maps to the CalendarEvent DMO Object **OwnerId** field.
* The Event DLO field **RecurrenceActivityId** maps to the CalendarEvent DMO Object **ActivityId** field.
* The Event DLO field **RecurrenceInstance** maps to the CalendarEvent DMO Object **RecurrenceInstance** field.
* The Event DLO field **RecurrenceInterval** maps to the CalendarEvent DMO Object **RecurrenceInterval** field.
* The Event DLO field **RecurrenceTimeZoneSidKey** maps to the CalendarEvent DMO Object **RecurrenceTimeZone** field.
* The Event DLO field **RecurrenceType** maps to the CalendarEvent DMO Object **RecurringEventFrequencyUom** field.
* The Event DLO field **ShowAs** maps to the CalendarEvent DMO Object **CalendarShowAs** field.
* The Event DLO field **WhatId** maps to the CalendarEvent DMO Object **RelatedItemId** field.
* The Event DLO field **WhoId** maps to the CalendarEvent DMO Object **AssignedToId** field.
* The Event DLO field **IsPrivateToBoolean** maps to the CalendarEvent DMO Object **IsPrivate** field.
* The Event DLO field **IsRecurringToBoolean** maps to the CalendarEvent DMO Object **IsRecurring** field.
* The Event DLO field **EventSubtype** maps to the CalendarEvent DMO Object **CalendarEventSubtype** field.
* The Event DLO field **OrchestratorIdentifier** maps to the CalendarEvent DMO Object **OrchestratorIdentifier** field.
