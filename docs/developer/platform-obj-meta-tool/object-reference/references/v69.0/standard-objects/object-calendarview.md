---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6724617e15f0e8aff4d0b5418ac73379391658edcc17118f5e5816f8a7cc38da
title: CalendarView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-calendarview.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calendarview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c74fcc8475f72e68fc2c90a2ca5404af6400de9166c785c730b6c8fdf56b69e
products:
  - Salesforce Platform
---

# CalendarView

These calendars can be created and assigned to users other than the creator. Available calendars include object, shared, public, resource, and user list calendars. Object calendars represent a calendar based on a Salesforce object, either standard or custom.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- All fields and entities referenced by field values must be accessible by the CalendarView creator even if the creator isn’t the CalendarView owner.

## Fields

### Color

- **Type:** string
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update
- **Description:** Represents the color used in the background for records displayed in a user’s calendar view within the user interface.

### CurrencyIsoCode

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Available only for organizations with the multicurrency feature enabled. Contains the ISO code for any currency allowed by the organization.

### DateHandlingType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Determined by the data type of the `StartField`.
- **Possible values:**
  - **Date**
  - **Datetime**

### DisplayField

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Represents the `SobjectType` field used as the subject for records displayed in a user’s calendar view within the user interface.

### EndField

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** An optional field that represents the sObjectType field used as the end time for records displayed in a user’s calendar view within the user interface. Must be a date or dateTime field that matches the type in `StartField`.

### FillPattern

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Represents the pattern displayed as the background for records displayed in a user’s calendar view within the user interface.
- **Possible values:**
  - **verticalStripes**
  - **ascDiagonalStripes**
  - **descDiagonalStripes**

### IsDisplayed

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Defines whether users can see a calendar’s records in their calendar view in the user interface. When `true`, records are visible in the user’s calendar view. When `false`, records are hidden from the user’s calendar view. The default is `true`. `IsDisplayed` can be `true` for up to 50 calendars.

### ListViewFilterId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** References the ListView used to filter records represented by the CalendarView. ListView must have the same sObjectType. If no `ListViewFilterId` is defined, the calendar displays only records with the same owner as the CalendarView.

This is a relationship field.
- **Relationship name:** ListViewFilter
- **Relationship type:** relationship
- **Refers to:** [ListView](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listview.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** A user-provided name that identifies the calendar. This isn’t an enumerated field; it can be any string to a maximum length of 80 characters.

### OwnerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Represents the owner of the CalendarView.

This is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### PublisherId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Represents the user, user list, public, or resource calendar from where event data is populated.

This is a polymorphic relationship field.
- **Relationship name:** Publisher
- **Relationship type:** relationship
- **Refers to:** [Calendar](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calendar.html), [ListView](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listview.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### SobjectType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The type of standard or custom Salesforce object that is used to create records for the CalendarView. Use the API name of the desired `SobjectType`.

### StartField

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Represents the `SobjectType` field used as the start time for records displayed in a user’s calendar view within the user interface. Must be a date or dateTime field type.

## Usage

To distribute a CalendarView to multiple users, IDs can be pulled from a group, user list, or profile. For this example, a CalendarView based on opportunity close dates is being distributed to a sales team in a public group, Sales Group:

```
Group userGroup = [SELECT Id FROM Group WHERE Name = 'Sales Group' LIMIT 1];
List<Id> groupId = new List<Id>();
groupId.add(userGroup.id);
List<GroupMember> groupMembers = [SELECT UserOrGroupId FROM GroupMember
   WHERE GroupId IN: groupId];

List<CalendarView> calendarViews = new List<CalendarView>();
for (GroupMember groupMember : groupMembers) {
   CalendarView calendarView = new CalendarView(name = 'Opportunity Close Dates’,
    SobjectType = 'Opportunity', StartField = 'CloseDate', DisplayField =
    'Name', OwnerId = groupMember.UserOrGroupId);
   calendarViews.add(calendarView);
}
insert calendarViews;
```

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CalendarViewChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

