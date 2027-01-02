---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3427d0ea941676473683d1b1067e11fa78a9e0e8433f227b213045955121da8
title: LifeSciMktProdtCodeSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescimktprodtcodeset.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescimktprodtcodeset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eacc23debb14cd17075e695bbce44bc7f96cc519bd239b5b1929c8dae7758faa
products:
  - Life Sciences
---

# LifeSciMktProdtCodeSet

Represents the relationship between a life science marketable product and a code set for a specific jurisdiction. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CodeSetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The schedule from the code set to which the jurisdiction and product apply.

  This field is a relationship field.

- **Relationship Name**: CodeSet
- **Refers To**: CodeSet

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The ISO currency code associated with the currency values in the life science marketable product code set. Available only for Salesforce orgs with the multicurrency feature enabled.
- **Default value**: `USD`
- **Possible values**:

  - `USD`—U.S. Dollar

### Jurisdiction

- **Type**: address
- **Properties**: Filter, Nillable
- **Description**: The compound form of the jurisdiction address. Read-only. See [Address Compound Fields](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/compound_fields_address.htm) for details on compound address fields.

### JurisdictionCity

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The city of the jurisdiction to which the relationship applies.

### JurisdictionCountry

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The country of the jurisdiction to which the relationship applies.

### JurisdictionCountryCode

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The country code of the jurisdiction to which the relationship applies.

### JurisdictionGeocodeAccuracy

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The geocode accuracy of the jurisdiction to which the relationship applies.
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

### JurisdictionLatitude

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The latitude of the jurisdiction to which the relationship applies.

### JurisdictionLongitude

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The longitude of the jurisdiction to which the relationship applies.

### JurisdictionPostalCode

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The postal code of the jurisdiction to which the relationship applies.

### JurisdictionState

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The state of the jurisdiction to which the relationship applies.

### JurisdictionStateCode

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The state code of the jurisdiction to which the relationship applies.

### JurisdictionStreet

- **Type**: textarea
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The street address of the jurisdiction to which the relationship applies.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record.

### LifeSciMarketableProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The life science marketable product to which the jurisdiction and code set apply.

  This field is a relationship field.

- **Relationship Name**: LifeSciMarketableProduct
- **Relationship Type**: Master-detail
- **Refers To**: LifeSciMarketableProduct (the master object)

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the life science marketable product code set.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The owner of the life science marketable product code set.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [LifeSciMktProdtCodeSetFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [LifeSciMktProdtCodeSetHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [LifeSciMktProdtCodeSetShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
