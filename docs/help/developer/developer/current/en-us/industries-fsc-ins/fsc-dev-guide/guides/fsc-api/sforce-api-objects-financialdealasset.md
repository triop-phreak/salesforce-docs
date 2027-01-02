---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99b107ec8454e357ff74d82a23a8ca4e966c01c1903ef3daa7f226c5d3fc5f74
title: FinancialDealAsset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-financialdealasset.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-financialdealasset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c3b4df5dab42abadd77b9d5d73ae544769333f08b291e60112d365b3aeaa967
products:
  - Financial Services
---

# FinancialDealAsset

Represents the assets included in the financial deal. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Address

- **Type**: address
- **Properties**: Filter, Nillable
- **Description**: The location of the asset.

  This is a compound field of type Address and combines these fields: City, Country, GeocodeAccuracy, Latitude, Longitude, PostalCode, State, and Street. For more information, see [Address Compound Fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/compound_fields_address.htm).

### AssetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The asset involved in the financial deal.

  This is a relationship field.

- **Relationship Name**: Asset
- **Relationship Type**: Lookup
- **Refers To**: Asset

### AssetType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the type of asset.
- **Possible values**:

  - `Office Space`
  - `Residential Space`

### FinancialDealId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The financial deal associated with the financial deal asset record.

  This is a relationship field.

- **Relationship Name**: FinancialDeal
- **Relationship Type**: Lookup
- **Refers To**: FinancialDeal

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
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the financial deal asset record.

### UnitCount

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total number of units.

### UnitOfMeasureId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The unit of measure for the asset.

  This is a relationship field.

- **Relationship Name**: UnitOfMeasure
- **Relationship Type**: Lookup
- **Refers To**: UnitOfMeasure

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [FinancialDealAssetChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [FinancialDealAssetFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [FinancialDealAssetHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
