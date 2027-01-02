---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4311d07ccf0509a4b418a03ada69c7e34fec991137f5d8dea7eb357368d18d1
title: OperatingHoursHoliday
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-operatinghoursholiday.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-operatinghoursholiday.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db4e2a2285d6782c23f96d9f9fc143c97750944784efdf0710131633088ce594
products:
  - Salesforce Platform
---
# OperatingHoursHoliday

Represents the day or hours for which a service territory and service resources exclusive to the service territory are unavailable in Field Service, Salesforce Scheduler, Salesforce Meetings, Sales Engagement, or Workforce Engagement.

## Version

Introduced in API version 50.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules
- Salesforce Scheduler or Field Service must be enabled.

## Fields

### DateAndTime

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** (Read-Only) The date or time for the holiday.

### HolidayId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the holiday that’s related to the operating hours indicated in the OperatingHoursId field.

This is a relationship field.
- **Relationship name:** Holiday
- **Relationship type:** relationship
- **Refers to:** [Holiday](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-holiday.html)

### OperatingHoursHolidayNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** (Read-Only) An auto-generated number identifying the operating hours holiday.

### OperatingHoursId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the operating hours that’s related to the holiday indicated in the HolidayId field.

This is a relationship field.
- **Relationship name:** OperatingHours
- **Relationship type:** masterdetail
- **Refers to:** [OperatingHours](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-operatinghours.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OperatingHoursHolidayHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [OperatingHoursHolidayFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [OperatingHoursHolidayChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

