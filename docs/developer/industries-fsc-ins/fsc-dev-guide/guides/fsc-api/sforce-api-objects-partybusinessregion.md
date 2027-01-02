---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb58b58c81f32ac5892fd61c8fcc1698a3a04ec4b2a5cf8b8b048626060dea5e
title: PartyBusinessRegion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-partybusinessregion.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-partybusinessregion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aad9c106cab0d62ed8dcc618102afce2cb17c00d53551e3cf31f1bb4a2f2f865
products:
  - Financial Services
---

# PartyBusinessRegion

Represents the trading regions of a party, covering both domestic and international locations, where the business entity is actively involved in trading activities. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BusinessRegionName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the name of the region where business activities are conducted.

### BusinessRegionType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the type of geographical region where business activities are conducted.

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the party stopped the trade activities with the country.

### IsActiveTradeRegion

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether a business entity is currently trading in the region (true) or not (false).
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: A unique number that represents the party business region.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the user who created the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### PartyProfileId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The party profile associated with the party business region.

  This field is a relationship field.

- **Relationship Name**: PartyProfile
- **Relationship Type**: Lookup
- **Refers To**: PartyProfile

### RecordTypeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: ID of the record type associated with the relationship.

  This field is a relationship field.

- **Relationship Name**: RecordType
- **Relationship Type**: Lookup
- **Refers To**: RecordType

### RegionReferenceObjectId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The country or state where the business activities are conducted.

  This field is a polymorphic relationship field.

- **Relationship Name**: RegionReferenceObject
- **Relationship Type**: Lookup
- **Refers To**: GeoCountry, GeoState

### RegionRevenuePercent

- **Type**: percent
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The percentage of the overall revenue contributed by the party trading region.

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the party started the trade activities with the country.

### TradeType

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Update
- **Description**: Specifies the type of financial transfer associated with the party.
