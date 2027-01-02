---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79d78d36b84e1a0380948d6a3ed9b3cdec22f53bc2bf078d455fd3af65658b22
title: Air Travel Energy Use DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-airtravelenergyusedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-airtravelenergyusedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55f40a9c8844d6ffed7048e48911f82510a03dce33c834250aaf7efcbef11850
products:
  - Data 360
---
# Air Travel Energy Use DMO

## Object Properties

**Object API Name:** `ssot__AirTravelEnergyUse__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SegmentDistanceUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **Scope3EmssnSrcId** has a FOREIGNKEY relationship with the [Scope 3 Emissions Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3emissionssourcedmo-dmo.md) `Id` field.
- **Scope3CrbnFtprntId** has a FOREIGNKEY relationship with the [Scope 3 Carbon Footprint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3carbonfootprintdmo-dmo.md) `Id` field.
- **AirTravelEmssnFctrId** has a FOREIGNKEY relationship with the [Air Travel Emission Factor DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-airtravelemissionsfactordmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AirTravelEmssnFctrId](#airtravelemssnfctrid)
- [CalculationDetailTxt](#calculationdetailtxt)
- [CarbonFootprintReportDate](#carbonfootprintreportdate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Ch4PassengerKmInKgCo2eQty](#ch4passengerkminkgco2eqty)
- [Ch4PassengerMileInKgCo2eQty](#ch4passengermileinkgco2eqty)
- [Co2PassengerKmInKgQty](#co2passengerkminkgqty)
- [Co2PassengerMileInKgQty](#co2passengermileinkgqty)
- [CostCenterName](#costcentername)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DestinationCityName](#destinationcityname)
- [DestinationCountry](#destinationcountry)
- [EndDate](#enddate)
- [HaulLengthTxt](#haullengthtxt)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRecordLockedInd](#isrecordlockedind)
- [KQ_AccountId](#kq_accountid)
- [KQ_AirTravelEmssnFctrId](#kq_airtravelemssnfctrid)
- [KQ_Id](#kq_id)
- [KQ_Scope3CrbnFtprntId](#kq_scope3crbnftprntid)
- [KQ_Scope3EmssnSrcId](#kq_scope3emssnsrcid)
- [KQ_SegmentDistanceUnitId](#kq_segmentdistanceunitid)
- [N2oPassengerKmInKgCo2eQty](#n2opassengerkminkgco2eqty)
- [N2oPassengerMileInKgCo2eQty](#n2opassengermileinkgco2eqty)
- [Name](#name)
- [Scope3CrbnFtprntId](#scope3crbnftprntid)
- [Scope3EmissionsInTco2eQty](#scope3emissionsintco2eqty)
- [Scope3EmssnSrcId](#scope3emssnsrcid)
- [SegmentDistanceInMilesQty](#segmentdistanceinmilesqty)
- [SegmentDistanceNumber](#segmentdistancenumber)
- [SegmentDistanceUnitId](#segmentdistanceunitid)
- [SourceCityName](#sourcecityname)
- [SourceCountry](#sourcecountry)
- [StartDate](#startdate)
- [SuplScope3EmissionsNumber](#suplscope3emissionsnumber)
- [SupplierId](#supplierid)
- [TravelerBaseCityName](#travelerbasecityname)
- [TravelerBaseCountry](#travelerbasecountry)
- [TravelerName](#travelername)
- [VendProvidedEmissionsInTco2eQty](#vendprovidedemissionsintco2eqty)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The ID of the company, its subsidiary, or its business unit that you're doing carbon accounting for.

### AirTravelEmssnFctrId

- **Field API Name:** `ssot__AirTravelEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The ID of the Air Travel Emissions Factor that's used to calculate the emissions.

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

### Ch4PassengerKmInKgCo2eQty

- **Field API Name:** `Ch4PassengerKmInKgCo2eQty__c`
- **Data Type:** DOUBLE
- **Description:** The CH4 emissions per kilometer that's calculated based on the emission factor.

### Ch4PassengerMileInKgCo2eQty

- **Field API Name:** `Ch4PassengerMileInKgCo2eQty__c`
- **Data Type:** DOUBLE
- **Description:** The CH4 emissions per mile that's calculated based on the emission factor.

### Co2PassengerKmInKgQty

- **Field API Name:** `Co2PassengerKmInKgQty__c`
- **Data Type:** DOUBLE
- **Description:** The CO2 emissions per kilometer that's calculated based on the emission factor.

### Co2PassengerMileInKgQty

- **Field API Name:** `Co2PassengerMileInKgQty__c`
- **Data Type:** DOUBLE
- **Description:** The CO2 emissions per mile that's calculated based on the emission factor.

### CostCenterName

- **Field API Name:** `ssot__CostCenterName__c`
- **Data Type:** TEXT
- **Description:** The name of the cost center for the energy use record.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DestinationCityName

- **Field API Name:** `ssot__DestinationCityName__c`
- **Data Type:** TEXT
- **Description:** The name of the destination city for the energy use record.

### DestinationCountry

- **Field API Name:** `ssot__DestinationCountry__c`
- **Data Type:** TEXT
- **Description:** The name of the destination country for the air travel of the energy use record.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the values of the energy use record are no longer valid.

### HaulLengthTxt

- **Field API Name:** `HaulLengthTxt__c`
- **Data Type:** TEXT
- **Description:** The haul length calculated based on the segment distance and the haul-length of the associated emissions factor record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** The ID of the energy use record.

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

### KQ_AirTravelEmssnFctrId

- **Field API Name:** `KQ_AirTravelEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AirTravelEmssnFctrId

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

### KQ_SegmentDistanceUnitId

- **Field API Name:** `KQ_SegmentDistanceUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SegmentDistanceUnitId

### N2oPassengerKmInKgCo2eQty

- **Field API Name:** `N2oPassengerKmInKgCo2eQty__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions per kilometer that's calculated based on the emission factor.

### N2oPassengerMileInKgCo2eQty

- **Field API Name:** `N2oPassengerMileInKgCo2eQty__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions per mile that's calculated based on the emission factor.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the energy use record.

### Scope3CrbnFtprntId

- **Field API Name:** `ssot__Scope3CrbnFtprntId__c`
- **Data Type:** TEXT
- **Description:** The scope 3 carbon footprint record for the energy use record.

### Scope3EmissionsInTco2eQty

- **Field API Name:** `Scope3EmissionsInTco2eQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions in metric tonnes of carbon dioxide equivalent.

### Scope3EmssnSrcId

- **Field API Name:** `ssot__Scope3EmssnSrcId__c`
- **Data Type:** TEXT
- **Description:** The scope 3 emission source for the energy use record.

### SegmentDistanceInMilesQty

- **Field API Name:** `SegmentDistanceInMilesQty__c`
- **Data Type:** DOUBLE
- **Description:** The segment distance for this air travel record in miles.

### SegmentDistanceNumber

- **Field API Name:** `ssot__SegmentDistanceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The segment distance for the air travel record.

### SegmentDistanceUnitId

- **Field API Name:** `ssot__SegmentDistanceUnitId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the segment distance.

### SourceCityName

- **Field API Name:** `ssot__SourceCityName__c`
- **Data Type:** TEXT
- **Description:** The name of the source city for the air travel.

### SourceCountry

- **Field API Name:** `ssot__SourceCountry__c`
- **Data Type:** TEXT
- **Description:** The name of the source country for the air travel.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the values of the energy use record become valid.

### SuplScope3EmissionsNumber

- **Field API Name:** `ssot__SuplScope3EmissionsNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions value that's used to calculate the total scope 3 emissions.

### SupplierId

- **Field API Name:** `ssot__SupplierId__c`
- **Data Type:** TEXT
- **Description:** The ID of the supplier for the energy use record.

### TravelerBaseCityName

- **Field API Name:** `ssot__TravelerBaseCityName__c`
- **Data Type:** TEXT
- **Description:** The name of the base city for the air traveler.

### TravelerBaseCountry

- **Field API Name:** `ssot__TravelerBaseCountry__c`
- **Data Type:** TEXT
- **Description:** The name of the base country for the air traveler.

### TravelerName

- **Field API Name:** `ssot__TravelerName__c`
- **Data Type:** TEXT
- **Description:** The name of the traveler.

### VendProvidedEmissionsInTco2eQty

- **Field API Name:** `VendProvidedEmissionsInTco2eQty__c`
- **Data Type:** DOUBLE
- **Description:** The scope 3 emissions provided by the vendor for the rental car booking or the aggregate details for multiple bookings. This emissions value overrides the calculated total scope 3 emissions.
