---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5c8e7f4fe4898e7471992eeac471ef0bc9f3a31d0c320c6cf488446de13856a
title: Annual Emssn Inventory Extension DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-annualemssninventoryextensiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-annualemssninventoryextensiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d10e8a5907cda044e471ffc035994cb06e0424fa25f7232c5df462512873ff51
products:
  - Data 360
---
# Annual Emssn Inventory Extension DMO

Represents additional information about a company's total carbon emissions for a particular year in metric tonnes of CO2e (tCO2e).

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AnnualEmssnInventoryExtension_std__dlm`  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AnnualEmissionInventoryId** has a FOREIGNKEY relationship with the [Annual Emissions Inventory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-annualemissionsinventorydmo-dmo.md) `Id` field.


## Fields

- [AllocScope1EmssnCmclBuildingsNbr](#allocscope1emssncmclbuildingsnbr)
- [AllocScope1EmssnDataCentersNbr](#allocscope1emssndatacentersnbr)
- [AllocScope1EmssnFleetVehiclesNbr](#allocscope1emssnfleetvehiclesnbr)
- [AllocScope1EmssnPrivateJetsNbr](#allocscope1emssnprivatejetsnbr)
- [AllocScope2EmssnFleetVehiclesNbr](#allocscope2emssnfleetvehiclesnbr)
- [AllocScope2EmssnPrivateJetsNbr](#allocscope2emssnprivatejetsnbr)
- [AllocScope2LocBsdEmssnCmclBldNbr](#allocscope2locbsdemssncmclbldnbr)
- [AllocScope2LocBsdEmssnDataCtrNbr](#allocscope2locbsdemssndatactrnbr)
- [AllocScope2MktBsdEmssnCmclBldNbr](#allocscope2mktbsdemssncmclbldnbr)
- [AllocScope2MktBsdEmssnDataCtrNbr](#allocscope2mktbsdemssndatactrnbr)
- [AllocScope3EmssnDnstrmLsdAstNbr](#allocscope3emssndnstrmlsdastnbr)
- [AllocScp1EmssnWstGenInTco2eNbr](#allocscp1emssnwstgenintco2enbr)
- [AllocScp3EmssnBusTrvlNbr](#allocscp3emssnbustrvlnbr)
- [AllocScp3EmssnCptlGoodsNbr](#allocscp3emssncptlgoodsnbr)
- [AllocScp3EmssnDnstrmTrnspDistrNbr](#allocscp3emssndnstrmtrnspdistrnbr)
- [AllocScp3EmssnEmpCommuteNbr](#allocscp3emssnempcommutenbr)
- [AllocScp3EmssnFranchisesNbr](#allocscp3emssnfranchisesnbr)
- [AllocScp3EmssnFuelEnrgyActvtyNbr](#allocscp3emssnfuelenrgyactvtynbr)
- [AllocScp3EmssnInvestmentsNbr](#allocscp3emssninvestmentsnbr)
- [AllocScp3EmssnProcSoldPrdctNbr](#allocscp3emssnprocsoldprdctnbr)
- [AllocScp3EmssnPurchGoodsSrvcsNbr](#allocscp3emssnpurchgoodssrvcsnbr)
- [AllocScp3EmssnUpstrmLsdAstNbr](#allocscp3emssnupstrmlsdastnbr)
- [AllocScp3EmssnUpstrmTrnspDistrNbr](#allocscp3emssnupstrmtrnspdistrnbr)
- [AllocScp3EmssnUseOfSoldPrdctNbr](#allocscp3emssnuseofsoldprdctnbr)
- [AllocScp3EmssnWstGenInOperNbr](#allocscp3emssnwstgeninopernbr)
- [AllocScp3EndLifeTreatSoldPrdctNbr](#allocscp3endlifetreatsoldprdctnbr)
- [AllocScp3MktEmssnFuelEnrgyNbr](#allocscp3mktemssnfuelenrgynbr)
- [AllocScp3UncategorizedEmssnNbr](#allocscp3uncategorizedemssnnbr)
- [AllocSuplScope3DnstrmEmissionsNbr](#allocsuplscope3dnstrmemissionsnbr)
- [AllocSuplScope3EmissionNbr](#allocsuplscope3emissionnbr)
- [AllocSuplScope3UpstrmEmissionsNbr](#allocsuplscope3upstrmemissionsnbr)
- [AnnualEmissionInventoryId](#annualemissioninventoryid)
- [AnnualEmssnInventoryExtensionName](#annualemssninventoryextensionname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AnnualEmissionInventoryId](#kq_annualemissioninventoryid)
- [KQ_Id](#kq_id)

### AllocScope1EmssnCmclBuildingsNbr

- **Field API Name:** `AllocScope1EmssnCmclBuildingsNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scope1 emssn cmcl buildings nbr. Do not include currency symbols or commas.

### AllocScope1EmssnDataCentersNbr

- **Field API Name:** `AllocScope1EmssnDataCentersNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scope1 emssn data centers nbr. Do not include currency symbols or commas.

### AllocScope1EmssnFleetVehiclesNbr

- **Field API Name:** `AllocScope1EmssnFleetVehiclesNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scope1 emssn fleet vehicles nbr. Do not include currency symbols or commas.

### AllocScope1EmssnPrivateJetsNbr

- **Field API Name:** `AllocScope1EmssnPrivateJetsNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scope1 emssn private jets nbr. Do not include currency symbols or commas.

### AllocScope2EmssnFleetVehiclesNbr

- **Field API Name:** `AllocScope2EmssnFleetVehiclesNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scope2 emssn fleet vehicles nbr. Do not include currency symbols or commas.

### AllocScope2EmssnPrivateJetsNbr

- **Field API Name:** `AllocScope2EmssnPrivateJetsNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scope2 emssn private jets nbr. Do not include currency symbols or commas.

### AllocScope2LocBsdEmssnCmclBldNbr

- **Field API Name:** `AllocScope2LocBsdEmssnCmclBldNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scope2 loc bsd emssn cmcl bld nbr. Do not include currency symbols or commas.

### AllocScope2LocBsdEmssnDataCtrNbr

- **Field API Name:** `AllocScope2LocBsdEmssnDataCtrNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scope2 loc bsd emssn data ctr nbr. Do not include currency symbols or commas.

### AllocScope2MktBsdEmssnCmclBldNbr

- **Field API Name:** `AllocScope2MktBsdEmssnCmclBldNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scope2 mkt bsd emssn cmcl bld nbr. Do not include currency symbols or commas.

### AllocScope2MktBsdEmssnDataCtrNbr

- **Field API Name:** `AllocScope2MktBsdEmssnDataCtrNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scope2 mkt bsd emssn data ctr nbr. Do not include currency symbols or commas.

### AllocScope3EmssnDnstrmLsdAstNbr

- **Field API Name:** `AllocScope3EmssnDnstrmLsdAstNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scope3 emssn dnstrm lsd ast nbr. Do not include currency symbols or commas.

### AllocScp1EmssnWstGenInTco2eNbr

- **Field API Name:** `AllocScp1EmssnWstGenInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scp1 emssn wst gen in tco2e nbr. Do not include currency symbols or commas.

### AllocScp3EmssnBusTrvlNbr

- **Field API Name:** `AllocScp3EmssnBusTrvlNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scp3 emssn bus trvl nbr. Do not include currency symbols or commas.

### AllocScp3EmssnCptlGoodsNbr

- **Field API Name:** `AllocScp3EmssnCptlGoodsNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scp3 emssn cptl goods nbr. Do not include currency symbols or commas.

### AllocScp3EmssnDnstrmTrnspDistrNbr

- **Field API Name:** `AllocScp3EmssnDnstrmTrnspDistrNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scp3 emssn dnstrm trnsp distr nbr. Do not include currency symbols or commas.

### AllocScp3EmssnEmpCommuteNbr

- **Field API Name:** `AllocScp3EmssnEmpCommuteNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scp3 emssn emp commute nbr. Do not include currency symbols or commas.

### AllocScp3EmssnFranchisesNbr

- **Field API Name:** `AllocScp3EmssnFranchisesNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scp3 emssn franchises nbr. Do not include currency symbols or commas.

### AllocScp3EmssnFuelEnrgyActvtyNbr

- **Field API Name:** `AllocScp3EmssnFuelEnrgyActvtyNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scp3 emssn fuel enrgy actvty nbr. Do not include currency symbols or commas.

### AllocScp3EmssnInvestmentsNbr

- **Field API Name:** `AllocScp3EmssnInvestmentsNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scp3 emssn investments nbr. Do not include currency symbols or commas.

### AllocScp3EmssnProcSoldPrdctNbr

- **Field API Name:** `AllocScp3EmssnProcSoldPrdctNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scp3 emssn proc sold prdct nbr. Do not include currency symbols or commas.

### AllocScp3EmssnPurchGoodsSrvcsNbr

- **Field API Name:** `AllocScp3EmssnPurchGoodsSrvcsNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scp3 emssn purch goods srvcs nbr. Do not include currency symbols or commas.

### AllocScp3EmssnUpstrmLsdAstNbr

- **Field API Name:** `AllocScp3EmssnUpstrmLsdAstNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scp3 emssn upstrm lsd ast nbr. Do not include currency symbols or commas.

### AllocScp3EmssnUpstrmTrnspDistrNbr

- **Field API Name:** `AllocScp3EmssnUpstrmTrnspDistrNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scp3 emssn upstrm trnsp distr nbr. Do not include currency symbols or commas.

### AllocScp3EmssnUseOfSoldPrdctNbr

- **Field API Name:** `AllocScp3EmssnUseOfSoldPrdctNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scp3 emssn use of sold prdct nbr. Do not include currency symbols or commas.

### AllocScp3EmssnWstGenInOperNbr

- **Field API Name:** `AllocScp3EmssnWstGenInOperNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scp3 emssn wst gen in oper nbr. Do not include currency symbols or commas.

### AllocScp3EndLifeTreatSoldPrdctNbr

- **Field API Name:** `AllocScp3EndLifeTreatSoldPrdctNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scp3 end life treat sold prdct nbr. Do not include currency symbols or commas.

### AllocScp3MktEmssnFuelEnrgyNbr

- **Field API Name:** `AllocScp3MktEmssnFuelEnrgyNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scp3 mkt emssn fuel enrgy nbr. Do not include currency symbols or commas.

### AllocScp3UncategorizedEmssnNbr

- **Field API Name:** `AllocScp3UncategorizedEmssnNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc scp3 uncategorized emssn nbr. Do not include currency symbols or commas.

### AllocSuplScope3DnstrmEmissionsNbr

- **Field API Name:** `AllocSuplScope3DnstrmEmissionsNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc supl scope3 dnstrm emissions nbr. Do not include currency symbols or commas.

### AllocSuplScope3EmissionNbr

- **Field API Name:** `AllocSuplScope3EmissionNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc supl scope3 emission nbr. Do not include currency symbols or commas.

### AllocSuplScope3UpstrmEmissionsNbr

- **Field API Name:** `AllocSuplScope3UpstrmEmissionsNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the alloc supl scope3 upstrm emissions nbr. Do not include currency symbols or commas.

### AnnualEmissionInventoryId

- **Field API Name:** `AnnualEmissionInventoryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AnnualEmssnInventoryExtensionName

- **Field API Name:** `AnnualEmssnInventoryExtensionName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the annual emssn inventory extension name.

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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AnnualEmissionInventoryId

- **Field API Name:** `KQ_AnnualEmissionInventoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AnnualEmissionInventoryId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
