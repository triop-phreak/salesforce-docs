---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11ec785d1c181d82695b6bebbd7dca7383ce9ef993129dbbac7b898f27dc5f13
title: Ground Travel Emission Factor DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-groundtravelemissionfactordmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-groundtravelemissionfactordmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32017f29d80cd9e88d6a5af965ebbce941b1744bbeba80c8fa207d839d311aa3
products:
  - Data 360
---
# Ground Travel Emission Factor DMO

## Object Properties

**Object API Name:** `ssot__GroundTravelEmissionFactor__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReferenceDataLoadLogId** has a FOREIGNKEY relationship with the [Reference Data Load Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referencedataloadlogdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CurrencyCode](#currencycode)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DistanceUnit](#distanceunit)
- [EmissionFactorDataSourceTxt](#emissionfactordatasourcetxt)
- [EmissionFactorUpdateYearCd](#emissionfactorupdateyearcd)
- [ExternalIdentifierTxt](#externalidentifiertxt)
- [GroundTravelEmssnFctrName](#groundtravelemssnfctrname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ReferenceDataLoadLogId](#kq_referencedataloadlogid)
- [PersCarEmssnInKgCh4DstnUnitQty](#perscaremssninkgch4dstnunitqty)
- [PersCarEmssnInKgCo2DstnUnitQty](#perscaremssninkgco2dstnunitqty)
- [PersCarEmssnInKgCo2eDstnUnitQty](#perscaremssninkgco2edstnunitqty)
- [PersCarEmssnInKgN2oDstnUnitQty](#perscaremssninkgn2odstnunitqty)
- [ReferenceDataLoadLogId](#referencedataloadlogid)
- [ShouldLockDtastUpdtForRecInd](#shouldlockdtastupdtforrecind)
- [TaxiEmssnInKgCh4DstnUnitQty](#taxiemssninkgch4dstnunitqty)
- [TaxiEmssnInKgCo2DstnUnitQty](#taxiemssninkgco2dstnunitqty)
- [TaxiEmssnInKgCo2eDstnUnitQty](#taxiemssninkgco2edstnunitqty)
- [TaxiEmssnInKgN2oDstnUnitQty](#taxiemssninkgn2odstnunitqty)
- [TaxiRateForDstnUnitRt](#taxiratefordstnunitrt)
- [TrainEmssnInKgCh4DstnUnitQty](#trainemssninkgch4dstnunitqty)
- [TrainEmssnInKgCo2DstnUnitQty](#trainemssninkgco2dstnunitqty)
- [TrainEmssnInKgCo2eDstnUnitQty](#trainemssninkgco2edstnunitqty)
- [TrainEmssnInKgN2oDstnUnitQty](#trainemssninkgn2odstnunitqty)
- [TrainRateForDstnUnitRt](#trainratefordstnunitrt)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CurrencyCode

- **Field API Name:** `CurrencyCode__c`
- **Data Type:** TEXT
- **Description:** The currency code for this procurement summary record. Possible values are: The default value is 'USD'.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DistanceUnit

- **Field API Name:** `DistanceUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the distance travelled. Possible values are: The default value is 'Kilometers'.

### EmissionFactorDataSourceTxt

- **Field API Name:** `EmissionFactorDataSourceTxt__c`
- **Data Type:** TEXT
- **Description:** The source of the emissions factor reference data.

### EmissionFactorUpdateYearCd

- **Field API Name:** `EmissionFactorUpdateYearCd__c`
- **Data Type:** TEXT
- **Description:** The year when the emissions factor reference data was last updated by a publishing authority. Possible values are:

### ExternalIdentifierTxt

- **Field API Name:** `ExternalIdentifierTxt__c`
- **Data Type:** TEXT
- **Description:** The external identifier for the emissions factor.

### GroundTravelEmssnFctrName

- **Field API Name:** `GroundTravelEmssnFctrName__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this GroundTravelEmissionFactor record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReferenceDataLoadLogId

- **Field API Name:** `KQ_ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceDataLoadLogId

### PersCarEmssnInKgCh4DstnUnitQty

- **Field API Name:** `PersCarEmssnInKgCh4DstnUnitQty__c`
- **Data Type:** DOUBLE
- **Description:** The CH4 emissions for personal cars that are calculated for this energy use record.

### PersCarEmssnInKgCo2DstnUnitQty

- **Field API Name:** `PersCarEmssnInKgCo2DstnUnitQty__c`
- **Data Type:** DOUBLE
- **Description:** The CO2 emissions for personal cars that are calculated for this energy use record.

### PersCarEmssnInKgCo2eDstnUnitQty

- **Field API Name:** `PersCarEmssnInKgCo2eDstnUnitQty__c`
- **Data Type:** DOUBLE
- **Description:** The conversion factor that's used to calculate the emissions from a personal car.

### PersCarEmssnInKgN2oDstnUnitQty

- **Field API Name:** `PersCarEmssnInKgN2oDstnUnitQty__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions for personal cars that are calculated for this energy use record.

### ReferenceDataLoadLogId

- **Field API Name:** `ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** The reference data load log record that's associated with the emissions factor.

### ShouldLockDtastUpdtForRecInd

- **Field API Name:** `ShouldLockDtastUpdtForRecInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the emissions factor record can be locked from dataset updates. The default value is

### TaxiEmssnInKgCh4DstnUnitQty

- **Field API Name:** `TaxiEmssnInKgCh4DstnUnitQty__c`
- **Data Type:** DOUBLE
- **Description:** The CH4 emissions for taxis that are calculated for this energy use record.

### TaxiEmssnInKgCo2DstnUnitQty

- **Field API Name:** `TaxiEmssnInKgCo2DstnUnitQty__c`
- **Data Type:** DOUBLE
- **Description:** The CO2 emissions for taxis that are calculated for this energy use record.

### TaxiEmssnInKgCo2eDstnUnitQty

- **Field API Name:** `TaxiEmssnInKgCo2eDstnUnitQty__c`
- **Data Type:** DOUBLE
- **Description:** The conversion factor that's used to calculate the emissions from a taxi and limousine.

### TaxiEmssnInKgN2oDstnUnitQty

- **Field API Name:** `TaxiEmssnInKgN2oDstnUnitQty__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions for taxis that are calculated for this energy use record.

### TaxiRateForDstnUnitRt

- **Field API Name:** `TaxiRateForDstnUnitRt__c`
- **Data Type:** DOUBLE
- **Description:** The rate value that's used to convert the taxi expense cost to distance.

### TrainEmssnInKgCh4DstnUnitQty

- **Field API Name:** `TrainEmssnInKgCh4DstnUnitQty__c`
- **Data Type:** DOUBLE
- **Description:** The CH4 emissions for trains that are calculated for this energy use record.

### TrainEmssnInKgCo2DstnUnitQty

- **Field API Name:** `TrainEmssnInKgCo2DstnUnitQty__c`
- **Data Type:** DOUBLE
- **Description:** The CO2 emissions for trains that are calculated for this energy use record.

### TrainEmssnInKgCo2eDstnUnitQty

- **Field API Name:** `TrainEmssnInKgCo2eDstnUnitQty__c`
- **Data Type:** DOUBLE
- **Description:** The conversion factor that's used to calculate the emissions from train travel.

### TrainEmssnInKgN2oDstnUnitQty

- **Field API Name:** `TrainEmssnInKgN2oDstnUnitQty__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions for trains that are calculated for this energy use record.

### TrainRateForDstnUnitRt

- **Field API Name:** `TrainRateForDstnUnitRt__c`
- **Data Type:** DOUBLE
- **Description:** The rate that's used to convert train expense cost to distance.
