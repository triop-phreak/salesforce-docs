---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25cd4655260f61a28babc9434e228290346fe07cacf6da65926986d4766978e1
title: Real Estate Property DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-realestatepropertydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-realestatepropertydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83efb31bbcd86c81ed657ebff5b444913940979423a08e07bdc45f1f797e14d3
products:
  - Data 360
---
# Real Estate Property DMO

## Object Properties

**Object API Name:** `ssot__RealEstateProperty__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AddressId](#addressid)
- [AssetId](#assetid)
- [BathroomCount](#bathroomcount)
- [BedroomCount](#bedroomcount)
- [BuiltUpArea](#builtuparea)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChimneyCount](#chimneycount)
- [ConstructionClass](#constructionclass)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DwellingType](#dwellingtype)
- [FenceCount](#fencecount)
- [FloorCount](#floorcount)
- [FloorType](#floortype)
- [FoundationType](#foundationtype)
- [GarageSpaceCount](#garagespacecount)
- [GarageType](#garagetype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsBasementIncluded](#isbasementincluded)
- [IsChimneyIncluded](#ischimneyincluded)
- [IsGatedCommunity](#isgatedcommunity)
- [IsPropertyOnSlope](#ispropertyonslope)
- [IsSepticSystemIncluded](#issepticsystemincluded)
- [IsSewerSystemIncluded](#issewersystemincluded)
- [IsSwimmingPoolIncluded](#isswimmingpoolincluded)
- [KitchenCount](#kitchencount)
- [KQ_Id](#kq_id)
- [LocationId](#locationid)
- [Name](#name)
- [RentedRoomCount](#rentedroomcount)
- [ResidentSmokerCount](#residentsmokercount)
- [RoofLastRepairedYear](#rooflastrepairedyear)
- [RoofType](#rooftype)
- [YearBuilt](#yearbuilt)

### AddressId

- **Field API Name:** `ssot__AddressId__c`
- **Data Type:** TEXT
- **Description:** Address of the property.

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related Asset record.

### BathroomCount

- **Field API Name:** `ssot__BathroomCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of bathrooms in the property.

### BedroomCount

- **Field API Name:** `ssot__BedroomCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of bedrooms in the property.

### BuiltUpArea

- **Field API Name:** `ssot__BuiltUpArea__c`
- **Data Type:** DOUBLE
- **Description:** Built Up Area of the property.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChimneyCount

- **Field API Name:** `ssot__ChimneyCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of chimneys in the property.

### ConstructionClass

- **Field API Name:** `ssot__ConstructionClass__c`
- **Data Type:** TEXT
- **Description:** Construction class (Framed, Joisted Masonry, Masonry Non Combustible, Modified or Semi Resistive, Fire resistive).

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DwellingType

- **Field API Name:** `ssot__DwellingType__c`
- **Data Type:** TEXT
- **Description:** Dwelling at the time of the policy creation (Ranch, Single Family, Condo).

### FenceCount

- **Field API Name:** `ssot__FenceCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of fences in the property.

### FloorCount

- **Field API Name:** `ssot__FloorCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of floor in the property.

### FloorType

- **Field API Name:** `ssot__FloorType__c`
- **Data Type:** TEXT
- **Description:** Current floor type at the policy creation(Carpet, hardwood).

### FoundationType

- **Field API Name:** `ssot__FoundationType__c`
- **Data Type:** TEXT
- **Description:** basement foundation, slab type, crawlspace.

### GarageSpaceCount

- **Field API Name:** `ssot__GarageSpaceCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of garage space in the property.

### GarageType

- **Field API Name:** `ssot__GarageType__c`
- **Data Type:** TEXT
- **Description:** Type of garage available in the property(Attached).

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RealEstateProperty record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsBasementIncluded

- **Field API Name:** `ssot__IsBasementIncluded__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the property has a basement.

### IsChimneyIncluded

- **Field API Name:** `ssot__IsChimneyIncluded__c`
- **Data Type:** BOOLEAN
- **Description:** Whether chimney is included in the property.

### IsGatedCommunity

- **Field API Name:** `ssot__IsGatedCommunity__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the property is part of a gated community.

### IsPropertyOnSlope

- **Field API Name:** `ssot__IsPropertyOnSlope__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the property is on a slope.

### IsSepticSystemIncluded

- **Field API Name:** `ssot__IsSepticSystemIncluded__c`
- **Data Type:** BOOLEAN
- **Description:** Whether septic system is included in the property.

### IsSewerSystemIncluded

- **Field API Name:** `ssot__IsSewerSystemIncluded__c`
- **Data Type:** BOOLEAN
- **Description:** Whether sewer system is included in the property.

### IsSwimmingPoolIncluded

- **Field API Name:** `ssot__IsSwimmingPoolIncluded__c`
- **Data Type:** BOOLEAN
- **Description:** Whether swimming pool is included in the property.

### KitchenCount

- **Field API Name:** `ssot__KitchenCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of kitchens in the property.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** Location of the property.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Real Estate Property.

### RentedRoomCount

- **Field API Name:** `ssot__RentedRoomCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of rented rooms in the property.

### ResidentSmokerCount

- **Field API Name:** `ssot__ResidentSmokerCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of residents who are smoker.

### RoofLastRepairedYear

- **Field API Name:** `ssot__RoofLastRepairedYear__c`
- **Data Type:** DOUBLE
- **Description:** Year the roof was last repaired was built.

### RoofType

- **Field API Name:** `ssot__RoofType__c`
- **Data Type:** TEXT
- **Description:** Current roof type of the property. For example,  Solar Tiles, Asphalt Shingles, Metal Roofing, Stone-coated steel.

### YearBuilt

- **Field API Name:** `ssot__YearBuilt__c`
- **Data Type:** DOUBLE
- **Description:** Year the property was built.
