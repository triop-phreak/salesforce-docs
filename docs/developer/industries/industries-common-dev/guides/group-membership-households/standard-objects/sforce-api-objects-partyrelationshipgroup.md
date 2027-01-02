---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97c77995b3e43339d9bf1e87bd96f3ddf558af967ebefe22ac985e94a6cee65d
title: PartyRelationshipGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/group-membership-households/standard-objects/sforce-api-objects-partyrelationshipgroup.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-partyrelationshipgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97872c6d85772f1ef4a29b089dd8a896cdcc685c3c271480c9412188451709ac
products:
  - Industry Solutions
---

# PartyRelationshipGroup

Represents a group of people living together such as a household, or a group of people affiliated with each other. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The parent account associated with the party relationship group.

  This field is a relationship field.

- **Relationship Name**: Account
- **Relationship Type**: Master-detail
- **Refers To**: Account (the master object)

### Category

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the category of the party relationship group.
- **Possible values**:

  - `Extended Family`
  - `Meals together`
  - `Staying under same roof`

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description of the party relationship group.

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The end date associated with the party relationship group.

### GroupIncome

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total income of the party relationship group.

### GroupSize

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of active members associated with the party relationship group.

### HousingType

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the housing type of the party relationship group. Examples include home or government-assisted housing.

  Available in API version 66.0 and later.

### IsExclFrHshldAutoNaming

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the related household account is excluded (true) from receiving automatic naming and greeting updates or not (false).

  This field is available in API version 68.0 and later.

  This field is available only if the Automatic Household Creation and Naming add-on license is enabled.

- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the party relationship group.

### PrimaryAddress

- **Type**: address
- **Properties**: Filter, Nillable
- **Description**: The primary address of the party relationship group.

### PrimaryCity

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The primary city of the party relationship group.

### PrimaryCountry

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The primary country of the party relationship group.

### PrimaryGeocodeAccuracy

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The level of accuracy of a location’s geographical coordinates compared with its physical address. A geocoding service typically provides this value based on the party relationship group’s latitude and longitude coordinates.
- **Possible values**:

  - `Address`
  - `Block`
  - `City`
  - `County`
  - `ExtendedZip`—Extended Zip
  - `NearAddress`—Near Address
  - `Neighborhood`
  - `State`
  - `Street`
  - `Unknown`
  - `Zip`

### PrimaryLatitude

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Used with Longitude to specify the precise geolocation of the party relationship group. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### PrimaryLongitude

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Used with Latitude to specify the precise geolocation of the party relationship group. Acceptable values are numbers between –180 and 180 with up to 15 decimal places.

### PrimaryPostalCode

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The primary postal code of the party relationship group.

### PrimaryState

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The primary state of the party relationship group.

### PrimaryStreet

- **Type**: textarea
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The primary street of the party relationship group.

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The start date associated with the party relationship group.

### Status

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The status of the party relationship group.
- **Default value**: `Active`
- **Possible values**:

  - `Active`
  - `Inactive`

### Subtype

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The subclassification of the party relationship group type.
- **Possible values**:

  - `Extension Household`
  - `Nuclear Household`
  - `Three Person Household`

### Type

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The type of the party relationship group.
- **Default value**: `Group`
- **Possible values**:

  - `Group`
  - `Household`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PartyRelationshipGroupChangeEvent](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md) (API Version 63.0)

  - : Change events are available for the object.

- [PartyRelationshipGroupFeed](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [PartyRelationshipGroupHistory](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.


