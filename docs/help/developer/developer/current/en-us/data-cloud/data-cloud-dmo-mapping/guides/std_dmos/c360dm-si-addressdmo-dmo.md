---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 668318ec0aef15677fbb50cd706ae54f79e15bd1c0218191ec834f70a8a5213b
title: Address DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-addressdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57d660d0d02a269e43e77171bac9d122b482be690ef8d40e7163f8188fabaa84
products:
  - Data 360
---
# Address DMO

## Object Properties

**Object API Name:** `ssot__Address__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PhysicalLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **ContactPointPhoneId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **ProvinceStateId** has a FOREIGNKEY relationship with the [State Province DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stateprovincedmo-dmo.md) `Id` field.


## Fields

- [AddressLine1](#addressline1)
- [AddressLine2](#addressline2)
- [AddressLine3](#addressline3)
- [AddressLine4](#addressline4)
- [AddressName](#addressname)
- [AddressType](#addresstype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CityName](#cityname)
- [ContactPhoneId](#contactphoneid)
- [ContactPointPhoneId](#contactpointphoneid)
- [CountryCode](#countrycode)
- [CountryName](#countryname)
- [CountyRegion](#countyregion)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DrivingDirectionText](#drivingdirectiontext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ContactPointPhoneId](#kq_contactpointphoneid)
- [KQ_Id](#kq_id)
- [KQ_PhysicalLocationId](#kq_physicallocationid)
- [KQ_ProvinceStateId](#kq_provincestateid)
- [Latitude](#latitude)
- [Longitude](#longitude)
- [PhysicalLocationId](#physicallocationid)
- [PostalCode](#postalcode)
- [PostalCodeText](#postalcodetext)
- [ProvinceStateId](#provincestateid)
- [StateProvinceName](#stateprovincename)

### AddressLine1

- **Field API Name:** `ssot__AddressLine1__c`
- **Data Type:** TEXT
- **Description:** The first line of the Address, for example, its street number and name.

### AddressLine2

- **Field API Name:** `ssot__AddressLine2__c`
- **Data Type:** TEXT
- **Description:** The second line of the Address, for example, its building or suite number.

### AddressLine3

- **Field API Name:** `ssot__AddressLine3__c`
- **Data Type:** TEXT
- **Description:** The third line of the Address.

### AddressLine4

- **Field API Name:** `ssot__AddressLine4__c`
- **Data Type:** TEXT
- **Description:** The fourth line of the Address.

### AddressName

- **Field API Name:** `ssot__AddressName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the address name.

### AddressType

- **Field API Name:** `ssot__AddressType__c`
- **Data Type:** TEXT
- **Description:** Picklist of address types. The values are: - Mailing - Shipping - Billing - Home.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CityName

- **Field API Name:** `ssot__CityName__c`
- **Data Type:** TEXT
- **Description:** The free-text name of the city, town, or village of the Address

### ContactPhoneId

- **Field API Name:** `ssot__ContactPhoneId__c`
- **Data Type:** TEXT
- **Description:** The primary phone number of the Address.

### ContactPointPhoneId

- **Field API Name:** `ssot__ContactPointPhoneId__c`
- **Data Type:** TEXT
- **Description:** The phone number for a party that's a contact for the Address, for example, 555-123-4567.

### CountryCode

- **Field API Name:** `ssot__CountryCode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the country code.

### CountryName

- **Field API Name:** `ssot__CountryName__c`
- **Data Type:** TEXT
- **Description:** The free-text value of the country name for the Address.

### CountyRegion

- **Field API Name:** `ssot__CountyRegion__c`
- **Data Type:** TEXT
- **Description:** A region or area within a County for the Address, such as a city, town, municipality, or borough.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** A brief description of the address.

### DrivingDirectionText

- **Field API Name:** `ssot__DrivingDirectionText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the driving direction text.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** The primary key ID of the Address.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ContactPointPhoneId

- **Field API Name:** `KQ_ContactPointPhoneId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactPointPhoneId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PhysicalLocationId

- **Field API Name:** `KQ_PhysicalLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PhysicalLocationId

### KQ_ProvinceStateId

- **Field API Name:** `KQ_ProvinceStateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProvinceStateId

### Latitude

- **Field API Name:** `ssot__Latitude__c`
- **Data Type:** DOUBLE
- **Description:** Used withLongitudeto specify the precise geolocation of the address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### Longitude

- **Field API Name:** `ssot__Longitude__c`
- **Data Type:** DOUBLE
- **Description:** Used withLatitudeto specify the precise geolocation of the address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places.

### PhysicalLocationId

- **Field API Name:** `ssot__PhysicalLocationId__c`
- **Data Type:** TEXT
- **Description:** The physical location of the Address.

### PostalCode

- **Field API Name:** `ssot__PostalCode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the postal code.

### PostalCodeText

- **Field API Name:** `ssot__PostalCodeText__c`
- **Data Type:** TEXT
- **Description:** The free-text value of the postal code of the Address.

### ProvinceStateId

- **Field API Name:** `ssot__ProvinceStateId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### StateProvinceName

- **Field API Name:** `ssot__StateProvinceName__c`
- **Data Type:** TEXT
- **Description:** The free-text value of the name of the state or province for the Address.
