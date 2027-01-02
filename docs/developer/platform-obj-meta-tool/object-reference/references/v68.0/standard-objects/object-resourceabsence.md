---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa906d10a78fc42c2c6125053a0ef76169c76298c1876e2f9ebb390df107e9a5
title: ResourceAbsence
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-resourceabsence.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-resourceabsence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ccd15202f7980b6f1e93a8fcdbac559fbb16e013e72ce11af146cf24d804b8f5
products:
  - Salesforce Platform
---
# ResourceAbsence

Represents a time period in which a service resource is unavailable to work in Field Service, Salesforce Scheduler, or Workforce Engagement.

## Version

Introduced in API version 38.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules
- Field Service or Workforce Engagement must be enabled.

## Fields

### AbsenceCategory

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0

### AbsenceNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** (Read only) An auto-generated number identifying the absence.

### Address

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** The compound form of the address associated with the absence.

### ApprovalStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### City

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The city of the address associated with the absence. Maximum length is 40 characters.

### Country

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The country of the address associated with the absence. Maximum length is 80 characters.

### CountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The description of the absence.

### DisplayColor

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0

### DisplayLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0

### End

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date and time when the absence ends.

### EstimatedTravelDistanceFrom

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### EstimatedTravelDistanceTo

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### EstimatedTravelTimeFrom

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### EstimatedTravelTimeTo

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### EstmtTravelTimeCalcMethodFrom

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0

### EstmtTravelTimeCalcMethodTo

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0

### EventId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Relationship name:** Event
- **Relationship type:** relationship
- **Refers to:** [Event](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.html)

### GeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The level of accuracy of a location’s geographical coordinates compared with its physical address. Usually provided by a geocoding service based on the address’s latitude and longitude coordinates. This field is available in the API only.

### IsAbsenceApproved

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 66.0
- **Default value:** false

### IsAbsenceTravelFromHomeBase

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 67.0
- **Default value:** false

### Latitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `Longitude` to specify the precise geolocation of the address associated with the absence. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

  **note:** This field is available in the API only.

### Longitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `Latitude` to specify the precise geolocation of the address associated with the absence. Acceptable values are numbers between –180 and 180 with up to 15 decimal places.

  **note:** This field is available in the API only.

### PostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ResourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The absent service resource.

This is a relationship field.
- **Relationship name:** Resource
- **Relationship type:** masterdetail
- **Refers to:** [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html)

### Start

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date and time when the absence begins.

### State

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The state of the address associated with the absence. Maximum length is 80 characters.

### StateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Street

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The street number and name of the address associated with the absence.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The type of absence: `Meeting`, `Training`, `Medical`, or `Vacation`. The default value is `Vacation`. You can add custom values if needed, but the name `Break` is reserved for the Field Service managed package.

## Usage

Resource absences you define periods of time when a service resource is unavailable to work. Unless you’re using the Field Service managed package, service resources can still be assigned to appointments that conflict with their absences.

**tip:** Create a trigger that sends an approval request to a supervisor when a service resource creates an absence.

If you’re not using the Field Service managed package, a calendar view isn’t available for individual service resources.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ResourceAbsenceChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

- [ResourceAbsenceFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ResourceAbsenceHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

