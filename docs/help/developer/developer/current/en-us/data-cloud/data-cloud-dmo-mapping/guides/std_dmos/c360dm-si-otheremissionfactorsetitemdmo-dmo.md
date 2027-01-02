---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c646bb0352c085363891aff4f3e9e5d586d1b5abc74161902107f09c0840ae26
title: Other Emission Factor Set Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-otheremissionfactorsetitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-otheremissionfactorsetitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86d0b858a5d92735f84efe1c2ea9a4d77d2eedcadcd1a82697df4ab01c111730
products:
  - Data 360
---
# Other Emission Factor Set Item DMO

## Object Properties

**Object API Name:** `ssot__OtherEmissionFactorSetItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentEmissionFactorId** has a FOREIGNKEY relationship with the [Other Emission Factor Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-otheremissionsfactorsetdmo-dmo.md) `Id` field.
- **ReferenceDataLoadLogId** has a FOREIGNKEY relationship with the [Reference Data Load Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referencedataloadlogdmo-dmo.md) `Id` field.


## Fields

- [CalorificValueNumber](#calorificvaluenumber)
- [CalorificValueUnitNameName](#calorificvalueunitnamename)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Ch4EmissionFactorNumber](#ch4emissionfactornumber)
- [Ch4EmissionFactorUnit](#ch4emissionfactorunit)
- [Co2eEmissionFactorInTco2eMwhQty](#co2eemissionfactorintco2emwhqty)
- [Co2EmissionFactorNumber](#co2emissionfactornumber)
- [Co2EmissionFactorUnit](#co2emissionfactorunit)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalIdentifier](#externalidentifier)
- [FuelType](#fueltype)
- [FuelTypeRefId](#fueltyperefid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ParentEmissionFactorId](#kq_parentemissionfactorid)
- [KQ_ReferenceDataLoadLogId](#kq_referencedataloadlogid)
- [N2oEmissionFactorNumber](#n2oemissionfactornumber)
- [N2oEmissionFactorUnit](#n2oemissionfactorunit)
- [Name](#name)
- [ParentEmissionFactorId](#parentemissionfactorid)
- [ReferenceDataLoadLogId](#referencedataloadlogid)
- [ShouldLockDtastUpdtForRec](#shouldlockdtastupdtforrec)
- [SuppliedEmissionsFactorNumber](#suppliedemissionsfactornumber)
- [SuppliedEmissionsFactorUnit](#suppliedemissionsfactorunit)

### CalorificValueNumber

- **Field API Name:** `ssot__CalorificValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The calorific value of the fuel source.

### CalorificValueUnitNameName

- **Field API Name:** `ssot__CalorificValueUnitNameName__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the calorific value of the fuel source.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Ch4EmissionFactorNumber

- **Field API Name:** `ssot__Ch4EmissionFactorNumber__c`
- **Data Type:** DOUBLE
- **Description:** The CH4 emissions factor for petroleum fuel source.

### Ch4EmissionFactorUnit

- **Field API Name:** `ssot__Ch4EmissionFactorUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the CH4 emissions factor.

### Co2eEmissionFactorInTco2eMwhQty

- **Field API Name:** `Co2eEmissionFactorInTco2eMwhQty__c`
- **Data Type:** DOUBLE
- **Description:** The CO2 equivalent emissions factor that's calculated from CO2, CH4, and N2O emissions factors

### Co2EmissionFactorNumber

- **Field API Name:** `ssot__Co2EmissionFactorNumber__c`
- **Data Type:** DOUBLE
- **Description:** The CO2 emissions factor for petroleum fuel sources.

### Co2EmissionFactorUnit

- **Field API Name:** `ssot__Co2EmissionFactorUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the CO2 emissions factor.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalIdentifier

- **Field API Name:** `ssot__ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The external identifier for the emissions factor.

### FuelType

- **Field API Name:** `ssot__FuelType__c`
- **Data Type:** TEXT
- **Description:** The type of fuel associated with this emissions factor record. For custom fuels, if the NamespacePrefix exists then this value is {NamespacePrefix}_custom_{DeveloperName of the FuelType object};

### FuelTypeRefId

- **Field API Name:** `FuelTypeRefId__c`
- **Data Type:** TEXT
- **Description:** The fuel type record related to the emissions factor.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this OtherEmissionFactorSetItem record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentEmissionFactorId

- **Field API Name:** `KQ_ParentEmissionFactorId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentEmissionFactorId

### KQ_ReferenceDataLoadLogId

- **Field API Name:** `KQ_ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceDataLoadLogId

### N2oEmissionFactorNumber

- **Field API Name:** `ssot__N2oEmissionFactorNumber__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions factor for petroleum fuel sources.

### N2oEmissionFactorUnit

- **Field API Name:** `ssot__N2oEmissionFactorUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the N2O emissions factor.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this OtherEmissionFactorSetItem record. Maximum size is 255 characters.

### ParentEmissionFactorId

- **Field API Name:** `ssot__ParentEmissionFactorId__c`
- **Data Type:** TEXT
- **Description:** The name of the parent emissions factor.

### ReferenceDataLoadLogId

- **Field API Name:** `ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** The reference data load log record that's associated with the emissions factor.

### ShouldLockDtastUpdtForRec

- **Field API Name:** `ssot__ShouldLockDtastUpdtForRec__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the emissions factor record can be locked from dataset updates.

### SuppliedEmissionsFactorNumber

- **Field API Name:** `ssot__SuppliedEmissionsFactorNumber__c`
- **Data Type:** DOUBLE
- **Description:** The CO2 equivalent emissions factor provided by the vendor to override the CO2e emissions factor that's calculated using the CO2, CH4, and N2O emission values.

### SuppliedEmissionsFactorUnit

- **Field API Name:** `ssot__SuppliedEmissionsFactorUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the supplied emissions factor value. For custom fuel unit of measure, if the NamespacePrefix exists then this value is {NamespacePrefix}_custom_{DeveloperName of the SustainabilityUom object};
