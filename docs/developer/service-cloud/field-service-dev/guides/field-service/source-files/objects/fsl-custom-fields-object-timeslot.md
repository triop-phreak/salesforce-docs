---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4cdcb8aca843389e69985d9ac5ef8bb3674fb8feae41fb2dfbf3136bff0c43b9
title: TimeSlot Custom Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/objects/fsl-custom-fields-object-timeslot.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-custom-fields-object-timeslot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c59283db20c7bb24e9cb175391cf6e000787f441ac27fca79b07b81049b4099
products:
  - Field Service
---

# TimeSlot Custom Fields

Custom fields associated with a period of time on a specified day of the week during which field service work can be performed in Field Service. Operating hours consist of one or more time slots.

The standard fields are documented in the [TimeSlot](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_timeslot.htm) object reference.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

Field Service managed package must be installed.

## Fields

### FSL\_\_Designated_Work_Boolean_Fields\_\_c

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Update
- **Description**: The type of designated work time slot. To convert a regular time slot to a designated one, use the calendar editor in the Visualforce page instead of editing this field manually in the record page.

  Additional values are added by the managed package when a time slot is converted to a designated work type. The values are the API names of the designated work boolean fields on the service appointment.

- **Possible values**:

  - `None`—Default

### FSL\_\_Slot_Color\_\_c

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The time slot color as it appears on the calendar editor in the Visualforce page. This field is populated by the system.
- **Possible values**:

  - `Amber`
  - `Asphalt`
  - `Black`
  - `Blue`
  - `Brown`
  - `Cyan`
  - `Green`
  - `Grey`
  - `Indigo`
  - `Lime`
  - `Orange`
  - `Pink`
  - `Purple`
  - `Red`
  - `Teal`
  - `Yellow`

**See Also**

- [Salesforce Object Reference: TimeSlot](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_timeslot.htm)
