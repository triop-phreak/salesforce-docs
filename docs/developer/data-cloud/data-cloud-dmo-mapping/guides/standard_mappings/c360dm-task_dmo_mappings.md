---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40ef22621c7d02f4f21873ed1480c342bf4d61df0958aae475f43cb4cdd96f03
title: Task DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-task_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-task_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e17163903b0e9cff5baec3c77d8843221bfad54867e7f6cb820250748be48d7
products:
  - Data 360
---
# Task DLO Mappings

The Task object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Task](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Task_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Task DMO Object
The Task DLO is mapped to the [Task DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-taskdmo-dmo.md).


![Mapping diagram for Task DLO to Task DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Task_to_TaskDmo_def_v3.svg '{"class": "image-lg"}')
* The Task DLO field **Description** maps to the Task DMO Object **Description** field.
* The Task DLO field **Id** maps to the Task DMO Object **Id** field.
* The Task DLO field **IsRecurrence** maps to the Task DMO Object **IsRecurring** field.
* The Task DLO field **RecurrenceActivityId** maps to the Task DMO Object **ActivityId** field.
* The Task DLO field **RecurrenceDayOfWeekMask** maps to the Task DMO Object **RecurrenceDayOfWeekNumber** field.
* The Task DLO field **Fmla_RecurrenceEndDateOnly_Date** maps to the Task DMO Object **RecurrenceEndDate** field.
* The Task DLO field **RecurrenceInterval** maps to the Task DMO Object **TaskRecurrenceTimeUom** field.
* The Task DLO field **Fmla_RecurrenceStartDateOnly_Date** maps to the Task DMO Object **RecurrenceStartDate** field.
* The Task DLO field **RecurrenceTimeZoneSidKey** maps to the Task DMO Object **TaskRecurrenceTimeZone** field.
* The Task DLO field **RecurrenceType** maps to the Task DMO Object **TaskRecurrenceType** field.
* The Task DLO field **ReminderDateTime** maps to the Task DMO Object **ReminderDateTime** field.
* The Task DLO field **Status** maps to the Task DMO Object **TaskStatus** field.
* The Task DLO field **Subject** maps to the Task DMO Object **SubjectText** field.
* The Task DLO field **WhatId** maps to the Task DMO Object **RelatedItemToId** field.
* The Task DLO field **Type** maps to the Task DMO Object **TaskType** field.
* The Task DLO field **DataSource** maps to the Task DMO Object **DataSourceId** field.
* The Task DLO field **DataSourceObject** maps to the Task DMO Object **DataSourceObjectId** field.
* The Task DLO field **AccountId** maps to the Task DMO Object **RelatedToItemAccountId** field.
* The Task DLO field **CallDisposition** maps to the Task DMO Object **TaskCallDisposition** field.
* The Task DLO field **CallDurationInSeconds** maps to the Task DMO Object **CallDurationInSeconds** field.
* The Task DLO field **CallType** maps to the Task DMO Object **TaskCallType** field.
* The Task DLO field **CreatedById** maps to the Task DMO Object **CreatedById** field.
* The Task DLO field **IsArchivedToBoolean** maps to the Task DMO Object **IsArchived** field.
* The Task DLO field **IsClosedToBoolean** maps to the Task DMO Object **IsClosed** field.
* The Task DLO field **IsReminderSetToBoolean** maps to the Task DMO Object **IsReminderSet** field.
* The Task DLO field **OwnerId** maps to the Task DMO Object **AssignedToId** field.
* The Task DLO field **Priority** maps to the Task DMO Object **TaskPriority** field.
* The Task DLO field **TaskSubtype** maps to the Task DMO Object **TaskAction** field.
* The Task DLO field **WhoId** maps to the Task DMO Object **WhoId** field.
* The Task DLO field **CreatedDate** maps to the Task DMO Object **CreatedDate** field.
* The Task DLO field **Fmla_ActivityDate_Date** maps to the Task DMO Object **StartDateTime** field.
