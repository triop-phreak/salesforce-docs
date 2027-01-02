---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 022e6887b6f4707fc8551bd8f0b8c3760b195d043f11fad6ea043ae07af031d0
title: Asset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_asset.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_asset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79ca621e52979e51a77ac4a93fb4672bfa988010cef84b7ed07017daa9d43e73
products:
  - Consumer Goods
---
# Asset

Standard and custom fields extend the standard Asset object in Consumer Goods Cloud to represent an item of commercial value, such as a product sold by your company or a competitor, that a customer has purchased.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Required. ID of the Account related to the asset. Must be a valid account ID. This field is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### Address

**Type:** address

**Properties:** Filter, Nillable

**Description:** The compound form of the Asset address

This is a compound field. The individual components are available as Street, City, State, PostalCode, Country, Latitude, Longitude, and GeocodeAccuracy.

### AssetLevel

**Type:** int

**Properties:** Filter, Group, Nillable, Sort

**Description:** Asset’s position in the asset hierarchy: Assets that have no parent or child assets, or that belong to a hierarchy have a level of 1 for the root asset. Child assets of the root asset have a level of 2, the children of level 2 assets have a level of 3, and so on. The asset level of assets created before the introduction of this field defaults to –1. After the asset record is updated, the asset level is calculated and automatically updated.

### AssetProvidedById

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Account that provided the asset, typically a manufacturer. This field is a relationship field.

**Relationship Name:** AssetProvidedBy

**Relationship Type:** Lookup

**Refers To:** Account

### AssetServicedById

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Account in charge of servicing the asset. This field is a relationship field.

**Relationship Name:** AssetServicedBy

**Relationship Type:** Lookup

**Refers To:** Account

### City

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The city detail for the address.

### ContactId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the related contact record. This field is a relationship field.

**Relationship Name:** Contact

**Relationship Type:** Lookup

**Refers To:** Contact

### Country

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The country detail for the address.

### Description

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** Description of the asset.

### GeocodeAccuracy

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Accuracy level of the geocode for the address.

Possible values are:

-   `Address`
-   `Block`
-   `City`
-   `County`
-   `ExtendedZip`
-   `NearAddress`
-   `Neighborhood`
-   `State`
-   `Street`
-   `Unknown`
-   `Zip`

### InStoreLocationId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Used with Longitude to specify the precise geolocation of the address.

This is a relationship field.

**Relationship Name:** InStoreLocation

**Relationship Type:** Lookup

**Refers To:** InStoreLocation

### InstallDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Date when the asset was installed.

### IsCompetitorProduct

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the asset represents a product sold by a competitor ( true ) or not ( false ). The default value is false .

### IsInternal

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the asset is produced or used internally ( true ) or not ( false ). The default value is false .

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** Date and time that the asset was last modified.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** Date and time that the asset was last viewed.

### Latitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Used with Latitude to specify the precise geolocation of the address.

### Longitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The postal code for the address.

### ManufactureDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date when the asset was manufactured. This field is available from API version 49.0 and later.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Required. Name of the asset.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Asset’s owner. By default, the asset owner is the user who created the asset record. This field is a relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** User

### ParentId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Asset’s parent asset. This field is a relationship field.

**Relationship Name:** Parent

**Relationship Type:** Lookup

**Refers To:** Asset

### PostalCode

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The state detail for the address.

### Price

**Type:** currency

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Pricing information for an asset.

### Product2Id

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Optional. ID of Product2 related to this asset. Must be a valid Product2 ID. This field is a relationship field.

**Relationship Name:** Product2

**Relationship Type:** Lookup

**Refers To:** Product2

### ProductCode

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** Product code of the related product.

### PurchaseDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Date on which this asset was purchased.

### Quantity

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Asset quantity purchased or installed.

### RootAssetId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** Read-only. The top-level asset in an asset hierarchy. Depending on where an asset lies in the hierarchy, the asset’s root can be the same as the parent. This field is a relationship field.

**Relationship Name:** RootAsset

**Relationship Type:** Lookup

**Refers To:** Asset

### SerialNumber

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Serial number of the asset.

### State

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The street detail for the address.

### Status

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Indicates the status of the asset. Customizable picklist.

Possible values are:

-   `Installed`
-   `Obsolete`
-   `Purchased`
-   `Registered`
-   `Shipped`

### StockKeepingUnit

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** Stock keeping unit assigned to the related product.

### Street

**Type:** textarea

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The street detail for the address.

### UsageEndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** End date or expiry date for asset use.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AssetHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[AssetOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[AssetShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
