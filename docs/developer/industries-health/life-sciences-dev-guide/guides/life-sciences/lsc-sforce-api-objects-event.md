---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d35e18343e1b0d74f21e4cc428e139e044084bd4c0908bcd89d031fbd9f16dbf
title: Fields on Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-event.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8b853d3c88dc57b9d9015e863329da147d3c6c5b3c9ed509598c61dd23b3270
products:
  - Life Sciences
---

# Fields on Event

Life Sciences Cloud fields extend the standard Event object to represent an event in the calendar. In the user interface, event and task records are collectively referred to as activities.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Contains a text description of the event. Limit: 32,000 characters.

### EndDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Available in API versions 13.0 and later. The time portion of this field is always transferred in the Coordinated Universal Time (UTC) time zone. Translate the time portion to or from a local time zone for the user or the application, as appropriate. This field is optional, depending on the following:


    -   If `IsAllDayEvent` is true, you can supply a value for either `DurationInMinutes` or `EndDateTime`. Supplying values in both fields is allowed if the values add up to the same amount of time. If both fields are `null`, the duration defaults to one day.
    -   If `IsAllDayEvent` is false, a value must be supplied for either `DurationInMinutes` or `EndDateTime`. Supplying values in both fields is allowed if the values add up to the same amount of time.
    Depending on your API version, errors with the `DurationInMinutes` and `EndDateTime` fields may appear in different places.

    -   Versions 38.0 and before—Errors always appear in the `DurationInMinutes` field.
    -   Versions 39.0 and later—If there’s no value for the `DurationInMinutes` field, errors appear in the `EndDateTime` field. Otherwise, they appear in the `DurationInMinutes` field.

### IsAllDayEvent

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the `ActivityDate` field (`true`) or the `ActivityDateTime` field (`false`) is used to define the date or time of the event. Label is **All-Day Event**. For more details, see the `DurationInMinutes` and `EndDateTime` fields on the [Event](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_event.htm) object.
- **Default value**: `false`

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Contains the ID of the user or public calendar who owns the event. Label is **Assigned to ID**.

  This is a polymorphic relationship field.

  By default, the event is assigned to the user who created it. If the event is created by the Automated Process user, add a different value for OwnerId. The Automated Process user isn’t a valid value for the OwnerId field.

- **Relationship Name**: Owner
- **Refers To**: Calendar, User

### StartDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Indicates the start date and time of the event. Available in versions 13.0 and later. If the Event `IsAllDayEvent` flag is set to true (indicating that it’s an all-day Event), then the event start date information is contained in the `StartDateTime` field. The time portion of this field is always transferred in the Coordinated Universal Time (UTC) time zone. Translate the time portion to or from a local time zone for the user or the application, as appropriate.

  If the Event `IsAllDayEvent` flag is set to false (indicating that it isn’t an all-day event), then the event start date information is contained in the `StartDateTime` field. The time portion is always transferred in the Coordinated Universal Time (UTC) time zone. You need to translate the time portion to or from a local time zone for the user or the application, as appropriate.

  If this field has a value, then `ActivityDate` and `ActivityDateTime` must either be `null` or match the value of this field.

### Subject

- **Type**: combobox
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The subject line of the event, such as Call, Email, or Meeting. Limit: 255 characters.

**See Also**

- [_Object Reference for the Salesforce Platform_: Event](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_event.htm)
