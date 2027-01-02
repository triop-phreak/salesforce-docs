---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a184cb04c62f6bd6621a9db34f132cd62090f73ffeeb4419169d6d1971266e36
title: ServiceTerritoryMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-serviceterritorymember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritorymember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f8fc45a16371204c98a0ea4ed3446743c55571ad489ef68d1c2b0e685ef870e
products:
  - Salesforce Platform
---
# ServiceTerritoryMember

Represents a service resource who can be assigned in a service territory in Field Service, Salesforce Scheduler, or Workforce Engagement.

## Version

Introduced in API version 38.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules
- Field Service or Workforce Engagement must be enabled.

## Fields

### Address

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** The member’s address. You may want to list the related service resource’s address in this field.

### City

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The city of the member’s address. Maximum length is 40 characters.

### Country

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The country of the member’s address. Maximum length is 80 characters.

### CountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### EffectiveEndDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date when the service resource is no longer a member of the territory. If the resource will be working in the territory for the foreseeable future, leave this field blank. This field is mainly useful for indicating when a temporary relocation ends.

### EffectiveStartDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date when the service resource becomes a member of the service territory.

### GeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The level of accuracy of a location’s geographical coordinates compared with its physical address. Usually provided by a geocoding service based on the address’s latitude and longitude coordinates.

  **note:** This field is available in the API only.

### Latitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `Longitude` to specify the precise geolocation of the member’s address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

  **note:** This field is available in the API only.

### Longitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `Latitude` to specify the precise geolocation of the member’s address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places.

  **note:** This field is available in the API only.

### MemberNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** (Read only) An auto-generated number identifying the service territory member.

### OperatingHoursId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The operating hours assigned to the service territory member. If no operating hours are specified, the member is assumed to use their parent service territory’s operating hours. If a member needs special operating hours, create them in Setup and select them in the `Operating Hours` lookup field on the member’s detail page.

This is a relationship field.
- **Relationship name:** OperatingHours
- **Relationship type:** relationship
- **Refers to:** [OperatingHours](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-operatinghours.html)

### PostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The postal code of the member’s address. Maximum length is 20 characters.

### Role

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 44.0

### ServiceResourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The service resource assigned to the service territory.

This is a relationship field.
- **Relationship name:** ServiceResource
- **Relationship type:** relationship
- **Refers to:** [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html)

### ServiceTerritoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The service territory that the service resource is assigned to.

This is a relationship field.
- **Relationship name:** ServiceTerritory
- **Relationship type:** masterdetail
- **Refers to:** [ServiceTerritory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritory.html)

### State

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The state of the member’s address. Maximum length is 80 characters.

### StateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Street

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The street number and name of the member’s address.

### TerritoryType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Primary, Secondary, or Relocation.

- The primary territory is typically the territory where the resource works most often—for example, near their home base. Service resources can only have one primary territory.
- Secondary territories are territories where the resource can be assigned to appointments if needed. Service resources can have multiple secondary territories.
- Relocation territories represent temporary moves for service resources. If you’re using the Field Service managed packages with the scheduling optimizer, resources with relocation territories are always assigned to services within their relocation territories during the specified relocation dates; if they don’t have a relocation territory, the primary territories are favored over the secondary.

For example, a service resource might have the following territories:

- Primary territory: `West Chicago`
- Secondary territories:
 - `East Chicago`
 - `South Chicago`
- Relocation territory: `Manhattan`, for a three-month period

### TravelModeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Description:** ID of the TravelMode used for travel time calculations. The travel mode includes information about the type of transportation, such as a car or walking, whether a vehicle can take toll roads, and whether a vehicle is transporting hazardous materials.

This field is a relationship field.
- **Relationship name:** TravelMode
- **Relationship type:** relationship
- **Refers to:** [TravelMode](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-travelmode.html)

## Usage

If you delete a service territory with members, the service resources who were members no longer have any connection to the territory.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ServiceTerritoryMemberChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

- [ServiceTerritoryMemberFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ServiceTerritoryMemberHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

