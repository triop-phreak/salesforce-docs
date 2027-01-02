---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 204b191013989cbaf4e81aab27ac9a683a823cbef73e265876ddba22f94503f3
title: BusinessHours
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-businesshours.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businesshours.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35cee95734792e9617b7f8c8a2d142755552be82a4b0ccbcd1e6268ebb895531
products:
  - Salesforce Platform
---

# BusinessHours

Specifies the business hours of your support organization. Escalation rules are run only during these hours.

Limit a list view to a maximum of 10,000 business hours.

If business hours are associated with any Holiday records, then business hours and escalation rules associated with business hours are suspended during the dates and times specified as holidays.

## Version

Introduced in API version 3.0.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules
- All users, even those without the “View Setup and Configuration” user permission, can view business hours via the API.

## Fields

### FridayEndTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 13.0
- **Description:** Time that business closes.

### FridayStartTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 13.0
- **Description:** Time that business opens.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 13.0
- **Description:** Indicates whether the business hours is active (`true`) or not active (`false`).
- **Default value:** false

### IsDefault

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 13.0
- **Description:** Indicates whether the business hours are set as the default business hours (`true`) or not (`false`).
- **Default value:** false

### MondayEndTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 13.0
- **Description:** Time that business closes.

### MondayStartTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 13.0
- **Description:** Time that business opens.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Introduced:** API version 13.0
- **Description:** The name of the business hours.

### SaturdayEndTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 13.0
- **Description:** Time that business closes.

### SaturdayStartTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 13.0
- **Description:** Time that business opens.

### SundayEndTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 13.0
- **Description:** Time that business closes.

### SundayStartTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 13.0
- **Description:** Time that business opens.

### ThursdayEndTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 13.0
- **Description:** Time that business closes.

### ThursdayStartTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 13.0
- **Description:** Time that business opens.

### TimeZoneSidKey

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 13.0
- **Description:** The time zone of the business hours.

### TuesdayEndTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 13.0
- **Description:** Time that business closes.

### TuesdayStartTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 13.0
- **Description:** Time that business opens.

### WednesdayEndTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 13.0
- **Description:** Time that business closes.

### WednesdayStartTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 13.0
- **Description:** Time that business opens.

## Usage

Use this object to specify the business hours at which your support team operates. Escalation rules only run during the business hours with which they are associated. To set business hours to 24-hours a day, set the times from midnight to midnight (00:00:00 ~ 00:00:00) on each day.

By default, business hours are set from 12:00 AM to 12:00 AM in the default time zone specified in your organization's profile.

