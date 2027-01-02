---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03e91f9a75302b9f1e4a9a6dc0e1c3873ebd2e565284da462b0a4b3c54667eff
title: Ground Travel Energy Use DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-groundtravelenergyusedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-groundtravelenergyusedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d60478a7eb95f41ec8e4b4428ef7881c71b226662f5a5771897393a62d1c9b2
products:
  - Data 360
---
# Ground Travel Energy Use DMO

## Object Properties

**Object API Name:** `ssot__GroundTravelEnergyUse__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **Scope3EmssnSrcId** has a FOREIGNKEY relationship with the [Scope 3 Emissions Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3emissionssourcedmo-dmo.md) `Id` field.
- **Scope3CrbnFtprntId** has a FOREIGNKEY relationship with the [Scope 3 Carbon Footprint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3carbonfootprintdmo-dmo.md) `Id` field.
- **PcmtEmssnFctrSetItem** has a FOREIGNKEY relationship with the [Procurement Emission Factor Set Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-procurementemissionfactorsetitemdmo-dmo.md) `Id` field.
- **GroundTravelEmssnFctrId** has a FOREIGNKEY relationship with the [Ground Travel Emission Factor DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-groundtravelemissionfactordmo-dmo.md) `Id` field.
- **DistanceUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [CalculationDetailTxt](#calculationdetailtxt)
- [CarbonFootprintReportDate](#carbonfootprintreportdate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Ch4EmissionsInKgQty](#ch4emissionsinkgqty)
- [Co2EmissionsInKgQty](#co2emissionsinkgqty)
- [CostCenterNumber](#costcenternumber)
- [CurrencyCode](#currencycode)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DistanceNumber](#distancenumber)
- [DistanceUnitId](#distanceunitid)
- [EndDate](#enddate)
- [ExpenseType](#expensetype)
- [GroundTravelEmssnFctrId](#groundtravelemssnfctrid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRecordLockedInd](#isrecordlockedind)
- [KQ_AccountId](#kq_accountid)
- [KQ_DistanceUnitId](#kq_distanceunitid)
- [KQ_GroundTravelEmssnFctrId](#kq_groundtravelemssnfctrid)
- [KQ_Id](#kq_id)
- [KQ_PcmtEmssnFctrSetItem](#kq_pcmtemssnfctrsetitem)
- [KQ_Scope3CrbnFtprntId](#kq_scope3crbnftprntid)
- [KQ_Scope3EmssnSrcId](#kq_scope3emssnsrcid)
- [N2oEmissionsInKgQty](#n2oemissionsinkgqty)
- [Name](#name)
- [PcmtEmssnFctrSetItem](#pcmtemssnfctrsetitem)
- [Scope3CrbnFtprntId](#scope3crbnftprntid)
- [Scope3EmissionsInTco2eQty](#scope3emissionsintco2eqty)
- [Scope3EmssnSrcId](#scope3emssnsrcid)
- [Scope3GhgCategory](#scope3ghgcategory)
- [StartDate](#startdate)
- [SuplScope3EmissionsNumber](#suplscope3emissionsnumber)
- [SupplierId](#supplierid)
- [TravelerName](#travelername)
- [TripCostAmount](#tripcostamount)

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

### Ch4EmissionsInKgQty

- **Field API Name:** `Ch4EmissionsInKgQty__c`
- **Data Type:** DOUBLE
- **Description:** The CH4 emissions that are calculated for this energy use record.

### Co2EmissionsInKgQty

- **Field API Name:** `Co2EmissionsInKgQty__c`
- **Data Type:** DOUBLE
- **Description:** The CO2 emissions that are calculated for this energy use record.

### CostCenterNumber

- **Field API Name:** `ssot__CostCenterNumber__c`
- **Data Type:** TEXT
- **Description:** The cost center associated with this energy use record.

### CurrencyCode

- **Field API Name:** `ssot__CurrencyCode__c`
- **Data Type:** TEXT
- **Description:** The currency in which the expense was made.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DistanceNumber

- **Field API Name:** `ssot__DistanceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The distance travelled during the data entry period.

### DistanceUnitId

- **Field API Name:** `ssot__DistanceUnitId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the distance traveled.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date until when the values of this energy use record are valid.

### ExpenseType

- **Field API Name:** `ssot__ExpenseType__c`
- **Data Type:** TEXT
- **Description:** The type of expense based on which emissions factors are used in the calculations.

### GroundTravelEmssnFctrId

- **Field API Name:** `ssot__GroundTravelEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The ground travel emission factors that are used to calculate the emissions.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Ground Travel Enrrgy Use Id.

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

### KQ_DistanceUnitId

- **Field API Name:** `KQ_DistanceUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DistanceUnitId

### KQ_GroundTravelEmssnFctrId

- **Field API Name:** `KQ_GroundTravelEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GroundTravelEmssnFctrId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PcmtEmssnFctrSetItem

- **Field API Name:** `KQ_PcmtEmssnFctrSetItem__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PcmtEmssnFctrSetItem

### KQ_Scope3CrbnFtprntId

- **Field API Name:** `KQ_Scope3CrbnFtprntId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Scope3CrbnFtprntId

### KQ_Scope3EmssnSrcId

- **Field API Name:** `KQ_Scope3EmssnSrcId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Scope3EmssnSrcId

### N2oEmissionsInKgQty

- **Field API Name:** `N2oEmissionsInKgQty__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions that are calculated for this energy use record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name for this energy use record.

### PcmtEmssnFctrSetItem

- **Field API Name:** `ssot__PcmtEmssnFctrSetItem__c`
- **Data Type:** TEXT
- **Description:** The procurement emissions factor set item that contains the emissions factor to be applied to this procurement item. This field is available in API version 57.0 and later.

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
- **Description:** The supplier associated with this record.

### TravelerName

- **Field API Name:** `ssot__TravelerName__c`
- **Data Type:** TEXT
- **Description:** The name of the traveler.

### TripCostAmount

- **Field API Name:** `ssot__TripCostAmount__c`
- **Data Type:** DOUBLE
- **Description:** The cost of the trip in the selected currency.
