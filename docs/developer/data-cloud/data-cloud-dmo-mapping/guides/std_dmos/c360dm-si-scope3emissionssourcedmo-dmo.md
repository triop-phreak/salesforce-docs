---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8497b58d363effb9e8d927a10c87777503cb5a466d66a95103d011dd75f91c6
title: Scope 3 Emissions Source DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-scope3emissionssourcedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3emissionssourcedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 957dc5a9cf98508f236cb913ceb2fd66a452ca669b976334542e413f5b93dbd2
products:
  - Data 360
---
# Scope 3 Emissions Source DMO

## Object Properties

**Object API Name:** `ssot__Scope3EmissionsSource__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **StateId** has a FOREIGNKEY relationship with the [State Province DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stateprovincedmo-dmo.md) `Id` field.
- **RentalCarEmssnFctrId** has a FOREIGNKEY relationship with the [Rental Car Emission Factor DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rentalcaremissionsfactordmo-dmo.md) `Id` field.
- **HotelStayEmssnFctrId** has a FOREIGNKEY relationship with the [Hotel Stay Emission Factor DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-hotelstayemissionfactordmo-dmo.md) `Id` field.
- **GroundTravelEmssnFctrId** has a FOREIGNKEY relationship with the [Ground Travel Emission Factor DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-groundtravelemissionfactordmo-dmo.md) `Id` field.
- **FrgtHaulingEmssnFctrId** has a FOREIGNKEY relationship with the [Freight Hauling Emission Factor DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-freighthaulingemissionfactordmo-dmo.md) `Id` field.
- **AirTravelEmssnFctrId** has a FOREIGNKEY relationship with the [Air Travel Emission Factor DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-airtravelemissionsfactordmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ParentEmissionSourceId** has a FOREIGNKEY relationship with the [Scope 3 Emissions Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3emissionssourcedmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AirTravelEmssnFctrId](#airtravelemssnfctrid)
- [BusinessRegion](#businessregion)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CityName](#cityname)
- [Country](#country)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [FrgtHaulingEmssnFctrId](#frgthaulingemssnfctrid)
- [GroundTravelEmssnFctrId](#groundtravelemssnfctrid)
- [HotelStayEmssnFctrId](#hotelstayemssnfctrid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_AirTravelEmssnFctrId](#kq_airtravelemssnfctrid)
- [KQ_FrgtHaulingEmssnFctrId](#kq_frgthaulingemssnfctrid)
- [KQ_GroundTravelEmssnFctrId](#kq_groundtravelemssnfctrid)
- [KQ_HotelStayEmssnFctrId](#kq_hotelstayemssnfctrid)
- [KQ_Id](#kq_id)
- [KQ_ParentEmissionSourceId](#kq_parentemissionsourceid)
- [KQ_RentalCarEmssnFctrId](#kq_rentalcaremssnfctrid)
- [KQ_StateId](#kq_stateid)
- [Name](#name)
- [ParentEmissionSourceId](#parentemissionsourceid)
- [PostalCode](#postalcode)
- [RentalCarEmssnFctrId](#rentalcaremssnfctrid)
- [Scope3EmissionSourceType](#scope3emissionsourcetype)
- [StateId](#stateid)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** Name of the company, it's subsidiary, or it's business unit for which you are doing carbon accounting.

### AirTravelEmssnFctrId

- **Field API Name:** `ssot__AirTravelEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The air travel emissions factor record that's used to calculate emissions from air travel.

### BusinessRegion

- **Field API Name:** `ssot__BusinessRegion__c`
- **Data Type:** TEXT
- **Description:** The business region where this asset is located.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CityName

- **Field API Name:** `ssot__CityName__c`
- **Data Type:** TEXT
- **Description:** The city where this asset is located.

### Country

- **Field API Name:** `ssot__Country__c`
- **Data Type:** TEXT
- **Description:** The country where this asset is located.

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
- **Description:** Description of the scope3 emissions source. Maximum size is 255 characters.

### FrgtHaulingEmssnFctrId

- **Field API Name:** `ssot__FrgtHaulingEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The freight hauling emissions factor record that's used to calculate emissions from freight hauling.

### GroundTravelEmssnFctrId

- **Field API Name:** `ssot__GroundTravelEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The ground travel emissions factor record that's used to calculate emissions from ground travel.

### HotelStayEmssnFctrId

- **Field API Name:** `ssot__HotelStayEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The hotel stay emissions factor record that's used to calculate emissions from hotel stay during business travel.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Id of the record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_AirTravelEmssnFctrId

- **Field API Name:** `KQ_AirTravelEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AirTravelEmssnFctrId

### KQ_FrgtHaulingEmssnFctrId

- **Field API Name:** `KQ_FrgtHaulingEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FrgtHaulingEmssnFctrId

### KQ_GroundTravelEmssnFctrId

- **Field API Name:** `KQ_GroundTravelEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GroundTravelEmssnFctrId

### KQ_HotelStayEmssnFctrId

- **Field API Name:** `KQ_HotelStayEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HotelStayEmssnFctrId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentEmissionSourceId

- **Field API Name:** `KQ_ParentEmissionSourceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentEmissionSourceId

### KQ_RentalCarEmssnFctrId

- **Field API Name:** `KQ_RentalCarEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RentalCarEmssnFctrId

### KQ_StateId

- **Field API Name:** `KQ_StateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StateId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### ParentEmissionSourceId

- **Field API Name:** `ssot__ParentEmissionSourceId__c`
- **Data Type:** TEXT
- **Description:** The parent asset that stores the aggregated emissions data of all the related assets.

### PostalCode

- **Field API Name:** `ssot__PostalCode__c`
- **Data Type:** TEXT
- **Description:** The postal code of this asset.

### RentalCarEmssnFctrId

- **Field API Name:** `ssot__RentalCarEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The rental car emissions factor record that's used to calculate emissions from the usage of rental cars.

### Scope3EmissionSourceType

- **Field API Name:** `ssot__Scope3EmissionSourceType__c`
- **Data Type:** TEXT
- **Description:** The type of activity causing emissions, such as business travel.

### StateId

- **Field API Name:** `ssot__StateId__c`
- **Data Type:** TEXT
- **Description:** The state where this asset is located.
