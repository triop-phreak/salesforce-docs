---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6f439b50ab46f70c0f3c42dd946e069b3a7ce0b0361cf2674dc2713d4d53313
title: Hotel Stay Energy Use DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-hotelstayenergyusedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-hotelstayenergyusedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e33d50a15cf4338989bd0183f303fd968fac9417da8905960329f80019a1e403
products:
  - Data 360
---
# Hotel Stay Energy Use DMO

## Object Properties

**Object API Name:** `ssot__HotelStayEnergyUse__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **Scope3EmssnSrcId** has a FOREIGNKEY relationship with the [Scope 3 Emissions Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3emissionssourcedmo-dmo.md) `Id` field.
- **Scope3CrbnFtprntId** has a FOREIGNKEY relationship with the [Scope 3 Carbon Footprint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3carbonfootprintdmo-dmo.md) `Id` field.
- **HotelStayEmssnFctrId** has a FOREIGNKEY relationship with the [Hotel Stay Emission Factor DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-hotelstayemissionfactordmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [CalculationDetailTxt](#calculationdetailtxt)
- [CarbonFootprintReportDate](#carbonfootprintreportdate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CostCenterName](#costcentername)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmssnFctrKgCo2eRoomPerNightQty](#emssnfctrkgco2eroompernightqty)
- [EndDate](#enddate)
- [HotelCityName](#hotelcityname)
- [HotelCountry](#hotelcountry)
- [HotelName](#hotelname)
- [HotelStayEmssnFctrId](#hotelstayemssnfctrid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRecordLockedInd](#isrecordlockedind)
- [KQ_AccountId](#kq_accountid)
- [KQ_HotelStayEmssnFctrId](#kq_hotelstayemssnfctrid)
- [KQ_Id](#kq_id)
- [KQ_Scope3CrbnFtprntId](#kq_scope3crbnftprntid)
- [KQ_Scope3EmssnSrcId](#kq_scope3emssnsrcid)
- [Name](#name)
- [RoomCount](#roomcount)
- [RoomType](#roomtype)
- [Scope3CrbnFtprntId](#scope3crbnftprntid)
- [Scope3EmissionsInTco2eQty](#scope3emissionsintco2eqty)
- [Scope3EmssnSrcId](#scope3emssnsrcid)
- [StartDate](#startdate)
- [StayNightsCount](#staynightscount)
- [SuplScope3EmissionsNumber](#suplscope3emissionsnumber)
- [SupplierId](#supplierid)
- [TravelerName](#travelername)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** Name of the company, it's subsidiary, or it's business unit for which you are doing carbon accounting.

### CalculationDetailTxt

- **Field API Name:** `CalculationDetailTxt__c`
- **Data Type:** TEXT
- **Description:** For internal use only. The native carbon calculations metadata.

### CarbonFootprintReportDate

- **Field API Name:** `ssot__CarbonFootprintReportDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the carbon footprint data of the associated stationary asset is due to be sent to a reporting body.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CostCenterName

- **Field API Name:** `ssot__CostCenterName__c`
- **Data Type:** TEXT
- **Description:** The cost center associated with this energy use record.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EmssnFctrKgCo2eRoomPerNightQty

- **Field API Name:** `EmssnFctrKgCo2eRoomPerNightQty__c`
- **Data Type:** DOUBLE
- **Description:** The emissions that are calculated based on the impact of staying in a hotel. This value is measured in kg of CO2 equivalents per night.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date until when the values of this energy use record are valid.

### HotelCityName

- **Field API Name:** `ssot__HotelCityName__c`
- **Data Type:** TEXT
- **Description:** The city in which the hotel is located.

### HotelCountry

- **Field API Name:** `ssot__HotelCountry__c`
- **Data Type:** TEXT
- **Description:** The country in which the hotel is located.

### HotelName

- **Field API Name:** `ssot__HotelName__c`
- **Data Type:** TEXT
- **Description:** The name of the hotel.

### HotelStayEmssnFctrId

- **Field API Name:** `ssot__HotelStayEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The hotel stay mission factors that are used to calculate the emissions.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this HotelStayEnergyUse record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRecordLockedInd

- **Field API Name:** `IsRecordLockedInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the waste footprint item record and the associated energy use records are locked for editing. The default value is 'false'.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_HotelStayEmssnFctrId

- **Field API Name:** `KQ_HotelStayEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HotelStayEmssnFctrId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_Scope3CrbnFtprntId

- **Field API Name:** `KQ_Scope3CrbnFtprntId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Scope3CrbnFtprntId

### KQ_Scope3EmssnSrcId

- **Field API Name:** `KQ_Scope3EmssnSrcId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Scope3EmssnSrcId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name for this energy use record.

### RoomCount

- **Field API Name:** `ssot__RoomCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of rooms in the hotel. This value is used to calculate the emissions.

### RoomType

- **Field API Name:** `ssot__RoomType__c`
- **Data Type:** TEXT
- **Description:** The type of room.

### Scope3CrbnFtprntId

- **Field API Name:** `ssot__Scope3CrbnFtprntId__c`
- **Data Type:** TEXT
- **Description:** The scope 3 carbon footprint record that's associated with this energy use record.

### Scope3EmissionsInTco2eQty

- **Field API Name:** `Scope3EmissionsInTco2eQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions in metric tonnes of carbon dioxide equivalent.

### Scope3EmssnSrcId

- **Field API Name:** `ssot__Scope3EmssnSrcId__c`
- **Data Type:** TEXT
- **Description:** The scope 3 emission source that's associated with this energy use record.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from when the values of this energy use record are valid.

### StayNightsCount

- **Field API Name:** `ssot__StayNightsCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of nights of hotel stay. This value is used to calculate the emissions.

### SuplScope3EmissionsNumber

- **Field API Name:** `ssot__SuplScope3EmissionsNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions value that's added to the calculated total scope 3 emissions value.

### SupplierId

- **Field API Name:** `ssot__SupplierId__c`
- **Data Type:** TEXT
- **Description:** This is a relationship field.

### TravelerName

- **Field API Name:** `ssot__TravelerName__c`
- **Data Type:** TEXT
- **Description:** The name of the traveler.
