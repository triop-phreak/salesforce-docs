---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c3420171cfc0af975c53ddb7c32202d65b293d105ba9859a61be35cfab84c65
title: OperatingHoursHoliday
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-psc-api-objects-operatinghoursholiday.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-psc-api-objects-operatinghoursholiday.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed12111e95d816e59cfee6c6e87b380cb9f389b7484709109a276428cd3d4abf
products:
  - Public Sector
---

# OperatingHoursHoliday

Represents the day or hours for which a provider or practitioner facility is unavailable to offer service.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules

This object is available if Provider Management is enabled in your org. To access the object, you need the Provider Management Access permission set or the Provider Management permission set license. Partner users need the Provider Management for Partner permission set or permission set license.

## Fields

### DateAndTime

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: (Read-Only) The date or time for the holiday.

### HolidayId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the holiday that’s related to the operating hours indicated in the OperatingHoursId field.

    This is a relationship field.

-   **Relationship Name**: Holiday
-   **Relationship Type**: Lookup
-   **Refers To**: Holiday

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### OperatingHoursHolidayNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: (Read-Only) An auto-generated number identifying the operating hours holiday.

### OperatingHoursId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the operating hours that’s related to the holiday indicated in the HolidayId field.

    This is a relationship field.

-   **Relationship Name**: OperatingHours
-   **Relationship Type**: Lookup
-   **Refers To**: OperatingHours

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, the associated objects are either available in the same API versions as the OperatingHoursHoliday object or in the specified API version and later.



- [OperatinghoursholidayFeed](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.







