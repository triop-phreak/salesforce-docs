---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d390de9ff50b1102329dad0693aba9ffba8cfb4373a0a1e70eb7f7d75d295fc4
title: Freight Hauling Emission Factor DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-freighthaulingemissionfactordmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-freighthaulingemissionfactordmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 974170203e5d3e61fb4f280835fc51a117ae93eed2e23870b9ad87c2bef21517
products:
  - Data 360
---
# Freight Hauling Emission Factor DMO

## Object Properties

**Object API Name:** `ssot__FreightHaulingEmissionFactor__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OtherEmssnFctrId** has a FOREIGNKEY relationship with the [Other Emission Factor Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-otheremissionsfactorsetdmo-dmo.md) `Id` field.
- **ReferenceDataLoadLogId** has a FOREIGNKEY relationship with the [Reference Data Load Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referencedataloadlogdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Ch4EmissionsFactorQty](#ch4emissionsfactorqty)
- [Ch4EmissionsFactorUnit](#ch4emissionsfactorunit)
- [Co2EmissionsFactorQty](#co2emissionsfactorqty)
- [Co2EmissionsFactorUnit](#co2emissionsfactorunit)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmissionFactorDataSourceTxt](#emissionfactordatasourcetxt)
- [EmissionFactorUpdateYearCd](#emissionfactorupdateyearcd)
- [ExternalIdentifierTxt](#externalidentifiertxt)
- [FreightHaulingModeCd](#freighthaulingmodecd)
- [FrgtHaulingEmssnFctrName](#frgthaulingemssnfctrname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_OtherEmssnFctrId](#kq_otheremssnfctrid)
- [KQ_ReferenceDataLoadLogId](#kq_referencedataloadlogid)
- [N2oEmissionsFactorQty](#n2oemissionsfactorqty)
- [N2oEmissionsFactorUnit](#n2oemissionsfactorunit)
- [OtherEmssnFctrId](#otheremssnfctrid)
- [ReferenceDataLoadLogId](#referencedataloadlogid)
- [ShouldLockDtastUpdtForRecInd](#shouldlockdtastupdtforrecind)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Ch4EmissionsFactorQty

- **Field API Name:** `Ch4EmissionsFactorQty__c`
- **Data Type:** DOUBLE
- **Description:** The CH4 emissions factor associated with the freight hauling mode.

### Ch4EmissionsFactorUnit

- **Field API Name:** `Ch4EmissionsFactorUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the CH4 emissions factor. Possible values are: The default value is 'G_PER_TONNE_KM'.

### Co2EmissionsFactorQty

- **Field API Name:** `Co2EmissionsFactorQty__c`
- **Data Type:** DOUBLE
- **Description:** The CO2 emissions factor associated with the freight hauling mode.

### Co2EmissionsFactorUnit

- **Field API Name:** `Co2EmissionsFactorUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the CO2 emissions factor. Possible values are: The default value is 'KG_PER_TONNE_KM'.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### FreightHaulingModeCd

- **Field API Name:** `FreightHaulingModeCd__c`
- **Data Type:** TEXT
- **Description:** The mode for freight hauling. Possible values are:

### FrgtHaulingEmssnFctrName

- **Field API Name:** `FrgtHaulingEmssnFctrName__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FreightHaulingEmissionFactor record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OtherEmssnFctrId

- **Field API Name:** `KQ_OtherEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OtherEmssnFctrId

### KQ_ReferenceDataLoadLogId

- **Field API Name:** `KQ_ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceDataLoadLogId

### N2oEmissionsFactorQty

- **Field API Name:** `N2oEmissionsFactorQty__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions factor associated with the freight hauling mode.

### N2oEmissionsFactorUnit

- **Field API Name:** `N2oEmissionsFactorUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the N2O emissions factor. Possible values are: The default value is 'G_PER_TONNE_KM'.

### OtherEmssnFctrId

- **Field API Name:** `OtherEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The other emission factors that are used to calculate the emissions. This is a relationship field.

### ReferenceDataLoadLogId

- **Field API Name:** `ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** The reference data load log record that's associated with the emissions factor.

### ShouldLockDtastUpdtForRecInd

- **Field API Name:** `ShouldLockDtastUpdtForRecInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the emissions factor record can be locked from dataset updates. The default value is
