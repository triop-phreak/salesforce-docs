---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8cb463546f48f418d3d58659a5ea5845f4f0d3cb219f1216cd0cae258a13d84
title: Calendar
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-calendar.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calendar.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c8cc7e57fad3301c9754bcd90c2f9be0d7728d1d40991be7c84c63a8951dcc2
products:
  - Salesforce Platform
---
# Calendar

Represents a calendar. This can be a default user calendar, public calendar, resource calendar, or holiday calendar.

Newly created users are assigned a default calendar automatically. Similarly, holiday calendars are created automatically for each organization.

## Version

Introduced in API version 45.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`, `search()`

## Special Access Rules
- Users with "View Setup and Configuration" user permissions can create, edit, and delete public and resource calendars in the user interface. All users, even those without the “View Setup and Configuration” user permission, can view calendars via the API.

## Fields

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** This field indicates whether a user can save events to the calendar.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** A user provided name that identifies the calendar. It is text-indexed for searchability. Note that this is not an enumerated field; it can be any string to a maximum length of 80 characters.

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of the calendar.
- **Possible values:**
  - **Holiday** — Holiday
  - **Public** — Public
  - **Resource** — Resource
  - **User** — User

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user that owns that calendar record. If Type=User, there’s a UserID associated (foreign key reference to the user). Otherwise, the user field is null.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

