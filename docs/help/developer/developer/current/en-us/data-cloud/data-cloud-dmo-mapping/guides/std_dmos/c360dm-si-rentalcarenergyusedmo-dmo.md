---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94dc9b03eec8fe00e168ffc153e27d83154f44c4c49ae03546d29f0107ba3062
title: Rental Car Energy Use DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-rentalcarenergyusedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rentalcarenergyusedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71952c2569b5ec1ad444885f057a6397e26df524ffc37f11ec21640f9e982ad4
products:
  - Data 360
---
# Rental Car Energy Use DMO

## Object Properties

**Object API Name:** `ssot__RentalCarEnergyUse__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RentalCarEmssnFctrId** has a FOREIGNKEY relationship with the [Rental Car Emission Factor DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rentalcaremissionsfactordmo-dmo.md) `Id` field.
- **DistanceUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **Scope3EmssnSrcId** has a FOREIGNKEY relationship with the [Scope 3 Emissions Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3emissionssourcedmo-dmo.md) `Id` field.
- **Scope3CrbnFtprntId** has a FOREIGNKEY relationship with the [Scope 3 Carbon Footprint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3carbonfootprintdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [CarbonFootprintReportDate](#carbonfootprintreportdate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CostCenter](#costcenter)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Distance](#distance)
- [DistanceUnitId](#distanceunitid)
- [EndDate](#enddate)
- [FuelType](#fueltype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_DistanceUnitId](#kq_distanceunitid)
- [KQ_Id](#kq_id)
- [KQ_RentalCarEmssnFctrId](#kq_rentalcaremssnfctrid)
- [KQ_Scope3CrbnFtprntId](#kq_scope3crbnftprntid)
- [KQ_Scope3EmssnSrcId](#kq_scope3emssnsrcid)
- [Name](#name)
- [RentalCarCompanyCode](#rentalcarcompanycode)
- [RentalCarCompanyName](#rentalcarcompanyname)
- [RentalCarEmssnFctrId](#rentalcaremssnfctrid)
- [Scope3CrbnFtprntId](#scope3crbnftprntid)
- [Scope3EmssnSrcId](#scope3emssnsrcid)
- [Scope3GhgCategory](#scope3ghgcategory)
- [StartDate](#startdate)
- [SuplScope3EmissionsNumber](#suplscope3emissionsnumber)
- [SupplierId](#supplierid)
- [TravelerName](#travelername)
- [VendorProvidedEmissionsInTco2eNumber](#vendorprovidedemissionsintco2enumber)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** Name of the company, it's subsidiary, or it's business unit for which you are doing carbon accounting.

### CarbonFootprintReportDate

- **Field API Name:** `ssot__CarbonFootprintReportDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the carbon footprint data of the associated stationary asset is due to be sent to a reporting body.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CostCenter

- **Field API Name:** `ssot__CostCenter__c`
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

### Distance

- **Field API Name:** `ssot__Distance__c`
- **Data Type:** DOUBLE
- **Description:** The distance travelled by the rental car.

### DistanceUnitId

- **Field API Name:** `ssot__DistanceUnitId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the distance travelled.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date until when the values of this energy use record are valid.

### FuelType

- **Field API Name:** `ssot__FuelType__c`
- **Data Type:** TEXT
- **Description:** The type of fuel consumed for this energy use record.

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

### KQ_DistanceUnitId

- **Field API Name:** `KQ_DistanceUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DistanceUnitId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RentalCarEmssnFctrId

- **Field API Name:** `KQ_RentalCarEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RentalCarEmssnFctrId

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
- **Description:** Name of the record.

### RentalCarCompanyCode

- **Field API Name:** `ssot__RentalCarCompanyCode__c`
- **Data Type:** TEXT
- **Description:** The code that identifies the rental car company.

### RentalCarCompanyName

- **Field API Name:** `ssot__RentalCarCompanyName__c`
- **Data Type:** TEXT
- **Description:** The name of the rental car company.

### RentalCarEmssnFctrId

- **Field API Name:** `ssot__RentalCarEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The reference data that contains the rental car emission factors necessary to complete the calculations.

### Scope3CrbnFtprntId

- **Field API Name:** `ssot__Scope3CrbnFtprntId__c`
- **Data Type:** TEXT
- **Description:** The scope 3 carbon footprint record that's associated with this energy use record.

### Scope3EmssnSrcId

- **Field API Name:** `ssot__Scope3EmssnSrcId__c`
- **Data Type:** TEXT
- **Description:** The scope 3 emission source that's associated with this energy use record.

### Scope3GhgCategory

- **Field API Name:** `ssot__Scope3GhgCategory__c`
- **Data Type:** TEXT
- **Description:** The scope 3 GHG category for the total scope 3 emissions related to the energy use.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from when the values of this energy use record are valid.

### SuplScope3EmissionsNumber

- **Field API Name:** `ssot__SuplScope3EmissionsNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions value that's added to the calculated total scope 3 emissions value.

### SupplierId

- **Field API Name:** `ssot__SupplierId__c`
- **Data Type:** TEXT
- **Description:** The supplier related to this record.

### TravelerName

- **Field API Name:** `ssot__TravelerName__c`
- **Data Type:** TEXT
- **Description:** The name of the traveler.

### VendorProvidedEmissionsInTco2eNumber

- **Field API Name:** `ssot__VendorProvidedEmissionsInTco2eNumber__c`
- **Data Type:** DOUBLE
- **Description:** The scope 3 emissions provided by the vendor for the rental car booking or the aggregate details for multiple bookings. This emissions value overrides the calculated total scope 3 emissions.
