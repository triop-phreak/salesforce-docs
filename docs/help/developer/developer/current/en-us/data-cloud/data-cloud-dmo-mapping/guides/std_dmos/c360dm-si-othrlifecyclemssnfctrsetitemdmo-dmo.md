---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02e6715996ecf5e103a46427e9e16ce681b758cb9d2ceb79b74b9e4e89e5d245
title: Othr Lifecycl Emssn Fctr Set Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-othrlifecyclemssnfctrsetitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-othrlifecyclemssnfctrsetitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1380cb5bd13ae046f73daf7f89f0d9a39ec213c5d5a658b1bb807671670b9af9
products:
  - Data 360
---
# Othr Lifecycl Emssn Fctr Set Item DMO

Represents the individual emissions factor for a fuel used to calculate emissions that occur throughout its lifecycle, from extraction to end-of-life. This fuel is used in stationary and vehicle assets other than electricity.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `OthrLifecyclEmssnFctrSetItem_std__dlm`  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentEmissionFactorId** has a FOREIGNKEY relationship with the [Othr Lifecycl Emssn Fctr Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-othrlifecyclemssnfctrsetdmo-dmo.md) `Id` field.
- **ReferenceDataLoadLogId** has a FOREIGNKEY relationship with the [Reference Data Load Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referencedataloadlogdmo-dmo.md) `Id` field.


## Fields

- [CalorificValueNbr](#calorificvaluenbr)
- [CalorificValueUnit](#calorificvalueunit)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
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
- [OthrLifecyclEmssnFctrSetItemName](#othrlifecyclemssnfctrsetitemname)
- [ParentEmissionFactorId](#parentemissionfactorid)
- [ReferenceDataLoadLogId](#referencedataloadlogid)
- [ShouldLockDtastUpdtForRec](#shouldlockdtastupdtforrec)
- [TrnsmDstrCh4EmssnFctrNbr](#trnsmdstrch4emssnfctrnbr)
- [TrnsmDstrCh4EmssnFctrUnit](#trnsmdstrch4emssnfctrunit)
- [TrnsmDstrCo2eEmssnKlNbr](#trnsmdstrco2eemssnklnbr)
- [TrnsmDstrCo2eEmssnKmNbr](#trnsmdstrco2eemssnkmnbr)
- [TrnsmDstrCo2eEmssnMwhNbr](#trnsmdstrco2eemssnmwhnbr)
- [TrnsmDstrCo2EmssnFctrNbr](#trnsmdstrco2emssnfctrnbr)
- [TrnsmDstrCo2EmssnFctrUnit](#trnsmdstrco2emssnfctrunit)
- [TrnsmDstrN2oEmssnFctrNbr](#trnsmdstrn2oemssnfctrnbr)
- [TrnsmDstrN2oEmssnFctrUnit](#trnsmdstrn2oemssnfctrunit)
- [TrnsmDstrSuplCo2eEmssnNbr](#trnsmdstrsuplco2eemssnnbr)
- [TrnsmDstrSuplCo2eEmssnUnit](#trnsmdstrsuplco2eemssnunit)
- [Well2TkCh4EmssnFctrNbr](#well2tkch4emssnfctrnbr)
- [Well2TkCh4EmssnFctrUnit](#well2tkch4emssnfctrunit)
- [Well2TkCo2eEmssnFctrKlNbr](#well2tkco2eemssnfctrklnbr)
- [Well2TkCo2eEmssnFctrKmNbr](#well2tkco2eemssnfctrkmnbr)
- [Well2TkCo2eEmssnFctrMwhNbr](#well2tkco2eemssnfctrmwhnbr)
- [Well2TkCo2EmssnFctrNbr](#well2tkco2emssnfctrnbr)
- [Well2TkCo2EmssnFctrUnit](#well2tkco2emssnfctrunit)
- [Well2TkN2oEmssnFctrNbr](#well2tkn2oemssnfctrnbr)
- [Well2TkN2oEmssnFctrUnit](#well2tkn2oemssnfctrunit)
- [Well2TkSuplCo2eEmssnNbr](#well2tksuplco2eemssnnbr)
- [Well2TkSuplCo2eEmssnUnit](#well2tksuplco2eemssnunit)
- [Well2TkTrnsmCh4EmssnNbr](#well2tktrnsmch4emssnnbr)
- [Well2TkTrnsmCh4EmssnUnit](#well2tktrnsmch4emssnunit)
- [Well2TkTrnsmCo2eEmssnKlNbr](#well2tktrnsmco2eemssnklnbr)
- [Well2TkTrnsmCo2eEmssnKmNbr](#well2tktrnsmco2eemssnkmnbr)
- [Well2TkTrnsmCo2eEmssnMwhNbr](#well2tktrnsmco2eemssnmwhnbr)
- [Well2TkTrnsmCo2EmssnNbr](#well2tktrnsmco2emssnnbr)
- [Well2TkTrnsmCo2EmssnUnit](#well2tktrnsmco2emssnunit)
- [Well2TkTrnsmN2oEmssnNbr](#well2tktrnsmn2oemssnnbr)
- [Well2TkTrnsmN2oEmssnUnit](#well2tktrnsmn2oemssnunit)
- [Well2TkTrnsmSuplCo2eNbr](#well2tktrnsmsuplco2enbr)
- [Well2TkTrnsmSuplCo2eUnit](#well2tktrnsmsuplco2eunit)

### CalorificValueNbr

- **Field API Name:** `CalorificValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the calorific value nbr. Do not include currency symbols or commas.

### CalorificValueUnit

- **Field API Name:** `CalorificValueUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the calorific value unit.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalIdentifier

- **Field API Name:** `ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the external identifier.

### FuelType

- **Field API Name:** `FuelType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the fuel type.

### FuelTypeRefId

- **Field API Name:** `FuelTypeRefId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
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

### OthrLifecyclEmssnFctrSetItemName

- **Field API Name:** `OthrLifecyclEmssnFctrSetItemName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the othr lifecycl emssn fctr set item name.

### ParentEmissionFactorId

- **Field API Name:** `ParentEmissionFactorId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ReferenceDataLoadLogId

- **Field API Name:** `ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ShouldLockDtastUpdtForRec

- **Field API Name:** `ShouldLockDtastUpdtForRec__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record should lock dtast updt for rec (true) or not (false).

### TrnsmDstrCh4EmssnFctrNbr

- **Field API Name:** `TrnsmDstrCh4EmssnFctrNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the trnsm dstr ch4 emssn fctr nbr. Do not include currency symbols or commas.

### TrnsmDstrCh4EmssnFctrUnit

- **Field API Name:** `TrnsmDstrCh4EmssnFctrUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the trnsm dstr ch4 emssn fctr unit.

### TrnsmDstrCo2eEmssnKlNbr

- **Field API Name:** `TrnsmDstrCo2eEmssnKlNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the trnsm dstr co2e emssn kl nbr. Do not include currency symbols or commas.

### TrnsmDstrCo2eEmssnKmNbr

- **Field API Name:** `TrnsmDstrCo2eEmssnKmNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the trnsm dstr co2e emssn km nbr. Do not include currency symbols or commas.

### TrnsmDstrCo2eEmssnMwhNbr

- **Field API Name:** `TrnsmDstrCo2eEmssnMwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the trnsm dstr co2e emssn mwh nbr. Do not include currency symbols or commas.

### TrnsmDstrCo2EmssnFctrNbr

- **Field API Name:** `TrnsmDstrCo2EmssnFctrNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the trnsm dstr co2 emssn fctr nbr. Do not include currency symbols or commas.

### TrnsmDstrCo2EmssnFctrUnit

- **Field API Name:** `TrnsmDstrCo2EmssnFctrUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the trnsm dstr co2 emssn fctr unit.

### TrnsmDstrN2oEmssnFctrNbr

- **Field API Name:** `TrnsmDstrN2oEmssnFctrNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the trnsm dstr n2o emssn fctr nbr. Do not include currency symbols or commas.

### TrnsmDstrN2oEmssnFctrUnit

- **Field API Name:** `TrnsmDstrN2oEmssnFctrUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the trnsm dstr n2o emssn fctr unit.

### TrnsmDstrSuplCo2eEmssnNbr

- **Field API Name:** `TrnsmDstrSuplCo2eEmssnNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the trnsm dstr supl co2e emssn nbr. Do not include currency symbols or commas.

### TrnsmDstrSuplCo2eEmssnUnit

- **Field API Name:** `TrnsmDstrSuplCo2eEmssnUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the trnsm dstr supl co2e emssn unit.

### Well2TkCh4EmssnFctrNbr

- **Field API Name:** `Well2TkCh4EmssnFctrNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the well2 tk ch4 emssn fctr nbr. Do not include currency symbols or commas.

### Well2TkCh4EmssnFctrUnit

- **Field API Name:** `Well2TkCh4EmssnFctrUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the well2 tk ch4 emssn fctr unit.

### Well2TkCo2eEmssnFctrKlNbr

- **Field API Name:** `Well2TkCo2eEmssnFctrKlNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the well2 tk co2e emssn fctr kl nbr. Do not include currency symbols or commas.

### Well2TkCo2eEmssnFctrKmNbr

- **Field API Name:** `Well2TkCo2eEmssnFctrKmNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the well2 tk co2e emssn fctr km nbr. Do not include currency symbols or commas.

### Well2TkCo2eEmssnFctrMwhNbr

- **Field API Name:** `Well2TkCo2eEmssnFctrMwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the well2 tk co2e emssn fctr mwh nbr. Do not include currency symbols or commas.

### Well2TkCo2EmssnFctrNbr

- **Field API Name:** `Well2TkCo2EmssnFctrNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the well2 tk co2 emssn fctr nbr. Do not include currency symbols or commas.

### Well2TkCo2EmssnFctrUnit

- **Field API Name:** `Well2TkCo2EmssnFctrUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the well2 tk co2 emssn fctr unit.

### Well2TkN2oEmssnFctrNbr

- **Field API Name:** `Well2TkN2oEmssnFctrNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the well2 tk n2o emssn fctr nbr. Do not include currency symbols or commas.

### Well2TkN2oEmssnFctrUnit

- **Field API Name:** `Well2TkN2oEmssnFctrUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the well2 tk n2o emssn fctr unit.

### Well2TkSuplCo2eEmssnNbr

- **Field API Name:** `Well2TkSuplCo2eEmssnNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the well2 tk supl co2e emssn nbr. Do not include currency symbols or commas.

### Well2TkSuplCo2eEmssnUnit

- **Field API Name:** `Well2TkSuplCo2eEmssnUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the well2 tk supl co2e emssn unit.

### Well2TkTrnsmCh4EmssnNbr

- **Field API Name:** `Well2TkTrnsmCh4EmssnNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the well2 tk trnsm ch4 emssn nbr. Do not include currency symbols or commas.

### Well2TkTrnsmCh4EmssnUnit

- **Field API Name:** `Well2TkTrnsmCh4EmssnUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the well2 tk trnsm ch4 emssn unit.

### Well2TkTrnsmCo2eEmssnKlNbr

- **Field API Name:** `Well2TkTrnsmCo2eEmssnKlNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the well2 tk trnsm co2e emssn kl nbr. Do not include currency symbols or commas.

### Well2TkTrnsmCo2eEmssnKmNbr

- **Field API Name:** `Well2TkTrnsmCo2eEmssnKmNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the well2 tk trnsm co2e emssn km nbr. Do not include currency symbols or commas.

### Well2TkTrnsmCo2eEmssnMwhNbr

- **Field API Name:** `Well2TkTrnsmCo2eEmssnMwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the well2 tk trnsm co2e emssn mwh nbr. Do not include currency symbols or commas.

### Well2TkTrnsmCo2EmssnNbr

- **Field API Name:** `Well2TkTrnsmCo2EmssnNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the well2 tk trnsm co2 emssn nbr. Do not include currency symbols or commas.

### Well2TkTrnsmCo2EmssnUnit

- **Field API Name:** `Well2TkTrnsmCo2EmssnUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the well2 tk trnsm co2 emssn unit.

### Well2TkTrnsmN2oEmssnNbr

- **Field API Name:** `Well2TkTrnsmN2oEmssnNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the well2 tk trnsm n2o emssn nbr. Do not include currency symbols or commas.

### Well2TkTrnsmN2oEmssnUnit

- **Field API Name:** `Well2TkTrnsmN2oEmssnUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the well2 tk trnsm n2o emssn unit.

### Well2TkTrnsmSuplCo2eNbr

- **Field API Name:** `Well2TkTrnsmSuplCo2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the well2 tk trnsm supl co2e nbr. Do not include currency symbols or commas.

### Well2TkTrnsmSuplCo2eUnit

- **Field API Name:** `Well2TkTrnsmSuplCo2eUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the well2 tk trnsm supl co2e unit.
