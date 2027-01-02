---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2791c22389ab83c252f0c581947234c117ac2181239997af2e7619abeac74dd3
title: Freight Hauling Energy Use DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-freighthaulingenergyusedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-freighthaulingenergyusedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da55f3ff9ecd96238269181f5556ec9909def17c5b6684a577c6377860778a13
products:
  - Data 360
---
# Freight Hauling Energy Use DMO

## Object Properties

**Object API Name:** `ssot__FreightHaulingEnergyUse__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [CalculationDetailTxt](#calculationdetailtxt)
- [CarbonFootprintReportDate](#carbonfootprintreportdate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Ch4EmissionsInKgQty](#ch4emissionsinkgqty)
- [Co2EmissionsInKgQty](#co2emissionsinkgqty)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Distance](#distance)
- [DistanceUnitId](#distanceunitid)
- [EndDate](#enddate)
- [FreightHaulingMode](#freighthaulingmode)
- [FrgtHaulingEmssnFctrId](#frgthaulingemssnfctrid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRecordLockedInd](#isrecordlockedind)
- [KQ_Id](#kq_id)
- [N2oEmissionsInKgQty](#n2oemissionsinkgqty)
- [Name](#name)
- [Scope3Category](#scope3category)
- [Scope3CrbnFtprntId](#scope3crbnftprntid)
- [Scope3EmissionsInTco2eQty](#scope3emissionsintco2eqty)
- [Scope3EmssnSrcId](#scope3emssnsrcid)
- [StartDate](#startdate)
- [SuplScope3EmissionsNumber](#suplscope3emissionsnumber)
- [SupplierId](#supplierid)
- [Weight](#weight)
- [WeightUnitId](#weightunitid)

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
- **Description:** The distance travelled by the freight vehicle.

### DistanceUnitId

- **Field API Name:** `ssot__DistanceUnitId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the distance travelled.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date until when the values of this energy use record are valid.

### FreightHaulingMode

- **Field API Name:** `ssot__FreightHaulingMode__c`
- **Data Type:** TEXT
- **Description:** The mode for freight hauling.

### FrgtHaulingEmssnFctrId

- **Field API Name:** `ssot__FrgtHaulingEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The freight hauling emission factors that are used to calculate the emissions.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Id of the record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRecordLockedInd

- **Field API Name:** `IsRecordLockedInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the waste footprint item record and the associated energy use records are locked for editing. The default value is 'false'.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### N2oEmissionsInKgQty

- **Field API Name:** `N2oEmissionsInKgQty__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions that are calculated for this energy use record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### Scope3Category

- **Field API Name:** `ssot__Scope3Category__c`
- **Data Type:** TEXT
- **Description:** The scope 3 freight category to allocate to this energy use record. This value is added to the corresponding scope 3 category in the carbon footprint.

### Scope3CrbnFtprntId

- **Field API Name:** `ssot__Scope3CrbnFtprntId__c`
- **Data Type:** TEXT
- **Description:** This field is automatically associated with an existing carbon footprint record or if a carbon footprint record doesn't exist for that year, a new carbon footprint record is generated based on the asset and start or end dates of the energy use record.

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

### SuplScope3EmissionsNumber

- **Field API Name:** `ssot__SuplScope3EmissionsNumber__c`
- **Data Type:** DOUBLE
- **Description:** The supplemental scope 3 emissions value that's added to the calculated total scope 3 emissions value.

### SupplierId

- **Field API Name:** `ssot__SupplierId__c`
- **Data Type:** TEXT
- **Description:** The supplier that's  associated with this energy use record.This is a relationship field.

### Weight

- **Field API Name:** `ssot__Weight__c`
- **Data Type:** DOUBLE
- **Description:** The weight transported by the freight vehicle.

### WeightUnitId

- **Field API Name:** `ssot__WeightUnitId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the weight transported by the freight vehicle.
