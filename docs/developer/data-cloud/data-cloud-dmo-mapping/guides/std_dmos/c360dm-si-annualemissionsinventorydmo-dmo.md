---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cef33badbc906e94015ec259f34974a4825813448d19ff980ae8391b845bae5
title: Annual Emissions Inventory DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-annualemissionsinventorydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-annualemissionsinventorydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9994d1ada95822ea37310b6f48904949070badd3b635de9b15c6a70f3235b118
products:
  - Data 360
---
# Annual Emissions Inventory DMO

## Object Properties

**Object API Name:** `ssot__AnnualEmissionsInventory__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AllocScope1And2EmssnNumber](#allocscope1and2emssnnumber)
- [AllocScope1EmissionsInTco2eQty](#allocscope1emissionsintco2eqty)
- [AllocScope1EmssnOverrideNumber](#allocscope1emssnoverridenumber)
- [AllocScope2EmssnInTco2eQty](#allocscope2emssnintco2eqty)
- [AllocScope2EmssnOverrideNumber](#allocscope2emssnoverridenumber)
- [AllocScope2LocBasedEmssnQty](#allocscope2locbasedemssnqty)
- [AllocScope2MktBasedEmssnQty](#allocscope2mktbasedemssnqty)
- [AllocScope3EmssnInTco2eQty](#allocscope3emssnintco2eqty)
- [AllocScope3EmssnOverrideNumber](#allocscope3emssnoverridenumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CmclBuildingScope1EmssnNumber](#cmclbuildingscope1emssnnumber)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmissionsAllocToFranchCatgQty](#emissionsalloctofranchcatgqty)
- [EmissionsAllocToInvestCatgQty](#emissionsalloctoinvestcatgqty)
- [EnergyUsageCmclBldOverridePercentage](#energyusagecmclbldoverridepercentage)
- [EnergyUsageCommercialBldNumber](#energyusagecommercialbldnumber)
- [EnergyUsageDataCentersNumber](#energyusagedatacentersnumber)
- [EnergyUsageDataCtrOverridePercentage](#energyusagedatactroverridepercentage)
- [FinalEmssnInTco2eNumber](#finalemssnintco2enumber)
- [FinalScope1EmssnInTco2eNumber](#finalscope1emssnintco2enumber)
- [FinalScope2EmssnInTco2eNumber](#finalscope2emssnintco2enumber)
- [FinalScope3EmssnInTco2eNumber](#finalscope3emssnintco2enumber)
- [FnlScp1And2EmssnInTco2eNumber](#fnlscp1and2emssnintco2enumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRecordLockedInd](#isrecordlockedind)
- [IsRecordLockedInternalInd](#isrecordlockedinternalind)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [RnwbleEnrgyUsgPctCmclBldPercentage](#rnwbleenrgyusgpctcmclbldpercentage)
- [RnwblEnrgyPctCmclBldOvridePercentage](#rnwblenrgypctcmclbldovridepercentage)
- [RnwblEnrgyPctDataCtrOvridePercentage](#rnwblenrgypctdatactrovridepercentage)
- [RnwblEnrgyUsgPctDataCtrPercentage](#rnwblenrgyusgpctdatactrpercentage)
- [Scope1EmissionsDataCenterNumber](#scope1emissionsdatacenternumber)
- [Scope1EmissionsFleetVehicleNumber](#scope1emissionsfleetvehiclenumber)
- [Scope1EmissionsPrivateJetNumber](#scope1emissionsprivatejetnumber)
- [Scope1EmssnCmclBldOvrideNumber](#scope1emssncmclbldovridenumber)
- [Scope1EmssnDataCentersOvrideNumber](#scope1emssndatacentersovridenumber)
- [Scope1EmssnPrivateJetsOvrideNumber](#scope1emssnprivatejetsovridenumber)
- [Scope2EmissionsFleetVehiclesNumber](#scope2emissionsfleetvehiclesnumber)
- [Scope2EmissionsPrivateJetNumber](#scope2emissionsprivatejetnumber)
- [Scope2EmissionsType](#scope2emissionstype)
- [Scope2LocBasedEmssnCmclBldNumber](#scope2locbasedemssncmclbldnumber)
- [Scope2LocBasedEmssnDataCtrNumber](#scope2locbasedemssndatactrnumber)
- [Scope2MarketBasedEmssnCmclBldNumber](#scope2marketbasedemssncmclbldnumber)
- [Scope2MarketBasedEmssnDataCtrNumber](#scope2marketbasedemssndatactrnumber)
- [Scope3EmissionsPercentage](#scope3emissionspercentage)
- [Scope3EmissionsType](#scope3emissionstype)
- [Scope3EmssnBusinessTravelNumber](#scope3emssnbusinesstravelnumber)
- [Scope3EmssnBusTravelPercentage](#scope3emssnbustravelpercentage)
- [Scope3EmssnCapitalGoodNumber](#scope3emssncapitalgoodnumber)
- [Scope3EmssnCapitalGoodsOvrideNumber](#scope3emssncapitalgoodsovridenumber)
- [Scope3EmssnCapitalGoodsPercentage](#scope3emssncapitalgoodspercentage)
- [Scope3EmssnCmclBldOvrideNumber](#scope3emssncmclbldovridenumber)
- [Scope3EmssnCommercialBuildingNumber](#scope3emssncommercialbuildingnumber)
- [Scope3EmssnDataCenterNumber](#scope3emssndatacenternumber)
- [Scope3EmssnDataCentersOvrideNumber](#scope3emssndatacentersovridenumber)
- [Scope3EmssnDnstrmTrnspDstrPercentage](#scope3emssndnstrmtrnspdstrpercentage)
- [Scope3EmssnEmpCommutingOvrideNumber](#scope3emssnempcommutingovridenumber)
- [Scope3EmssnEmpCommutingPercentage](#scope3emssnempcommutingpercentage)
- [Scope3EmssnEmployeeCommutingNumber](#scope3emssnemployeecommutingnumber)
- [Scope3EmssnFleetVehicleNumber](#scope3emssnfleetvehiclenumber)
- [Scope3EmssnFranchiseNumber](#scope3emssnfranchisenumber)
- [Scope3EmssnFranchisesOverrideNumber](#scope3emssnfranchisesoverridenumber)
- [Scope3EmssnFranchisesPercentage](#scope3emssnfranchisespercentage)
- [Scope3EmssnInvestmentNumber](#scope3emssninvestmentnumber)
- [Scope3EmssnInvestmentsOverrideNumber](#scope3emssninvestmentsoverridenumber)
- [Scope3EmssnInvestmentsPercentage](#scope3emssninvestmentspercentage)
- [Scope3EmssnPrivateJetNumber](#scope3emssnprivatejetnumber)
- [Scope3EmssnUseOfSoldPrdctPercentage](#scope3emssnuseofsoldprdctpercentage)
- [Scope3EmssnUseOfSoldProductNumber](#scope3emssnuseofsoldproductnumber)
- [Scope3EmssnWasteGenInOperNumber](#scope3emssnwastegeninopernumber)
- [Scope3UncategorizedEmissionNumber](#scope3uncategorizedemissionnumber)
- [Scp1EmssnFleetVehiclesOvrideNumber](#scp1emssnfleetvehiclesovridenumber)
- [Scp1EmssnWstGenInTco2eNumber](#scp1emssnwstgenintco2enumber)
- [Scp1EmssnWstGenOvrideInTco2eNumber](#scp1emssnwstgenovrideintco2enumber)
- [Scp2EmssnFleetVehiclesOvrideNumber](#scp2emssnfleetvehiclesovridenumber)
- [Scp2EmssnPrivateJetsOvrideNumber](#scp2emssnprivatejetsovridenumber)
- [Scp2LocBsdEmssnCmclBldOvrideNumber](#scp2locbsdemssncmclbldovridenumber)
- [Scp2LocBsdEmssnDataCtrOvrideNumber](#scp2locbsdemssndatactrovridenumber)
- [Scp2MktBsdEmssnCmclBldOvrideNumber](#scp2mktbsdemssncmclbldovridenumber)
- [Scp2MktBsdEmssnDataCtrOvrideNumber](#scp2mktbsdemssndatactrovridenumber)
- [Scp3EmssnBusinessTravelOvrideNumber](#scp3emssnbusinesstravelovridenumber)
- [Scp3EmssnDnstrmLeasedAssetNumber](#scp3emssndnstrmleasedassetnumber)
- [Scp3EmssnDnstrmLeasedAssetPercentage](#scp3emssndnstrmleasedassetpercentage)
- [Scp3EmssnDnstrmLeasedAstOvrideNumber](#scp3emssndnstrmleasedastovridenumber)
- [Scp3EmssnDnstrmTrnspDstrOvrideNumber](#scp3emssndnstrmtrnspdstrovridenumber)
- [Scp3EmssnDownstreamTrnspDstrNumber](#scp3emssndownstreamtrnspdstrnumber)
- [Scp3EmssnEolSoldPrdctOvrideNumber](#scp3emssneolsoldprdctovridenumber)
- [Scp3EmssnEolTreatOfSoldPrdctNumber](#scp3emssneoltreatofsoldprdctnumber)
- [Scp3EmssnEolTreatSoldPrdctPercentage](#scp3emssneoltreatsoldprdctpercentage)
- [Scp3EmssnFleetVehiclesOvrideNumber](#scp3emssnfleetvehiclesovridenumber)
- [Scp3EmssnFuelEnergyActivityNumber](#scp3emssnfuelenergyactivitynumber)
- [Scp3EmssnFuelEnrgyActivityPercentage](#scp3emssnfuelenrgyactivitypercentage)
- [Scp3EmssnFuelEnrgyActvtyOvrideNumber](#scp3emssnfuelenrgyactvtyovridenumber)
- [Scp3EmssnPrivateJetsOvrideNumber](#scp3emssnprivatejetsovridenumber)
- [Scp3EmssnProcSoldPrdctOverrideNumber](#scp3emssnprocsoldprdctoverridenumber)
- [Scp3EmssnProcSoldProductNumber](#scp3emssnprocsoldproductnumber)
- [Scp3EmssnProcSoldProductsPercentage](#scp3emssnprocsoldproductspercentage)
- [Scp3EmssnPurchGoodsAndServiceNumber](#scp3emssnpurchgoodsandservicenumber)
- [Scp3EmssnPurchGoodsAndSrvcsPct](#scp3emssnpurchgoodsandsrvcspct)
- [Scp3EmssnPurchGoodsSrvcsOvrideNumber](#scp3emssnpurchgoodssrvcsovridenumber)
- [Scp3EmssnUpstreamLeasedAssetsNumber](#scp3emssnupstreamleasedassetsnumber)
- [Scp3EmssnUpstreamTrnspDstrNumber](#scp3emssnupstreamtrnspdstrnumber)
- [Scp3EmssnUpstrmLeasedAsstPercentage](#scp3emssnupstrmleasedasstpercentage)
- [Scp3EmssnUpstrmLeasedAstOvrideNumber](#scp3emssnupstrmleasedastovridenumber)
- [Scp3EmssnUpstrmTrnspDstrOvrideNumber](#scp3emssnupstrmtrnspdstrovridenumber)
- [Scp3EmssnUpstrmTrnspDstrPercentage](#scp3emssnupstrmtrnspdstrpercentage)
- [Scp3EmssnUseOfSoldPrdctOvrideNumber](#scp3emssnuseofsoldprdctovridenumber)
- [Scp3EmssnWasteGenInOperOvrideNumber](#scp3emssnwastegeninoperovridenumber)
- [Scp3EmssnWasteGenInOperPercentage](#scp3emssnwastegeninoperpercentage)
- [Scp3MktEmssnFuelEnrgyQty](#scp3mktemssnfuelenrgyqty)
- [Scp3MktFuelEnrgyOverrideQty](#scp3mktfuelenrgyoverrideqty)
- [Scp3UncatEmssnOverridePercentage](#scp3uncatemssnoverridepercentage)
- [Scp3UncatgEmssnPercentage](#scp3uncatgemssnpercentage)
- [SuplScope3EmssnPercentage](#suplscope3emssnpercentage)
- [TotalAllocEmissionsInTco2eNumber](#totalallocemissionsintco2enumber)
- [TotalEmissionsPercentage](#totalemissionspercentage)
- [TotalScope1And2EmissionsNumber](#totalscope1and2emissionsnumber)
- [TotalScope1EmissionsOverrideNumber](#totalscope1emissionsoverridenumber)
- [TotalScope1EmissionsQty](#totalscope1emissionsqty)
- [TotalScope2EmissionsOverrideNumber](#totalscope2emissionsoverridenumber)
- [TotalScope2EmissionsQty](#totalscope2emissionsqty)
- [TotalScope3EmissionsQty](#totalscope3emissionsqty)
- [TotalScope3EmssnOverrideNumber](#totalscope3emssnoverridenumber)
- [TotalSuplScope3EmssnOverrideNumber](#totalsuplscope3emssnoverridenumber)
- [TotalSuplScp3EmssnNumber](#totalsuplscp3emssnnumber)
- [TotScope2LocBasedEmssnQty](#totscope2locbasedemssnqty)
- [TotScope2MarketBsdEmssnQty](#totscope2marketbsdemssnqty)
- [UniqueIdxTxt](#uniqueidxtxt)
- [Year](#year)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The name of the company, its subsidiary, or its business unit that you're doing carbon accounting for.

### AllocScope1And2EmssnNumber

- **Field API Name:** `ssot__AllocScope1And2EmssnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The scope 1 and scope 2 emissions allocated to the inventory of an account.

### AllocScope1EmissionsInTco2eQty

- **Field API Name:** `AllocScope1EmissionsInTco2eQty__c`
- **Data Type:** DOUBLE
- **Description:** The scope 1 emissions allocated to the inventory of an account.

### AllocScope1EmssnOverrideNumber

- **Field API Name:** `ssot__AllocScope1EmssnOverrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the scope 1 emissions that are allocated to the inventory of an account.

### AllocScope2EmssnInTco2eQty

- **Field API Name:** `AllocScope2EmssnInTco2eQty__c`
- **Data Type:** DOUBLE
- **Description:** The scope 2 emissions allocated to the inventory of an account.

### AllocScope2EmssnOverrideNumber

- **Field API Name:** `ssot__AllocScope2EmssnOverrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the scope 2 emissions that are allocated to the inventory of an account.

### AllocScope2LocBasedEmssnQty

- **Field API Name:** `AllocScope2LocBasedEmssnQty__c`
- **Data Type:** DOUBLE
- **Description:** The scope 2 location-based emissions allocated to the inventory of an account.

### AllocScope2MktBasedEmssnQty

- **Field API Name:** `AllocScope2MktBasedEmssnQty__c`
- **Data Type:** DOUBLE
- **Description:** The scope 2 market-based emissions allocated to the inventory of an account.

### AllocScope3EmssnInTco2eQty

- **Field API Name:** `AllocScope3EmssnInTco2eQty__c`
- **Data Type:** DOUBLE
- **Description:** The scope 3 emissions allocated to the inventory of an account.

### AllocScope3EmssnOverrideNumber

- **Field API Name:** `ssot__AllocScope3EmssnOverrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the scope 3 emissions that are allocated to the inventory of an account.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CmclBuildingScope1EmssnNumber

- **Field API Name:** `ssot__CmclBuildingScope1EmssnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The scope 1 emissions from the Cmcl Building. The emissions are calculated based on the commercial building emissions in the related carbon footprint record or the override value.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EmissionsAllocToFranchCatgQty

- **Field API Name:** `EmissionsAllocToFranchCatgQty__c`
- **Data Type:** DOUBLE
- **Description:** The emissions from child or partner companies that are allocated to GHG category 14 - Franchises category of the parent company account.

### EmissionsAllocToInvestCatgQty

- **Field API Name:** `EmissionsAllocToInvestCatgQty__c`
- **Data Type:** DOUBLE
- **Description:** The emissions from child or partner companies that are allocated to GHG Category 15 - Investments category of the parent company account.

### EnergyUsageCmclBldOverridePercentage

- **Field API Name:** `ssot__EnergyUsageCmclBldOverridePercentage__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the energy used in the Cmcl Bld.

### EnergyUsageCommercialBldNumber

- **Field API Name:** `ssot__EnergyUsageCommercialBldNumber__c`
- **Data Type:** DOUBLE
- **Description:** The energy used in all the Cmcl Bld that is related to the carbon footprint record or the override value.

### EnergyUsageDataCentersNumber

- **Field API Name:** `ssot__EnergyUsageDataCentersNumber__c`
- **Data Type:** DOUBLE
- **Description:** The energy used in all the data centers that are related to the carbon footprint record or the override value.

### EnergyUsageDataCtrOverridePercentage

- **Field API Name:** `ssot__EnergyUsageDataCtrOverridePercentage__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the energy that's used in data centers.

### FinalEmssnInTco2eNumber

- **Field API Name:** `ssot__FinalEmssnInTco2eNumber__c`
- **Data Type:** DOUBLE
- **Description:** The consolidated emissions of an account that includes allocated emissions of a related account that's a child or partner account.

### FinalScope1EmssnInTco2eNumber

- **Field API Name:** `ssot__FinalScope1EmssnInTco2eNumber__c`
- **Data Type:** DOUBLE
- **Description:** The consolidated scope 1 emissions of an account that includes allocated scope 1 emissions of a related account that's a child or partner account.

### FinalScope2EmssnInTco2eNumber

- **Field API Name:** `ssot__FinalScope2EmssnInTco2eNumber__c`
- **Data Type:** DOUBLE
- **Description:** The consolidated scope 2 emissions of an account that includes allocated scope 2 emissions of a related account that's a child or partner account.

### FinalScope3EmssnInTco2eNumber

- **Field API Name:** `ssot__FinalScope3EmssnInTco2eNumber__c`
- **Data Type:** DOUBLE
- **Description:** The consolidated scope 3 emissions of an account that includes allocated scope 3 emissions of a related account that's a child or partner account.

### FnlScp1And2EmssnInTco2eNumber

- **Field API Name:** `ssot__FnlScp1And2EmssnInTco2eNumber__c`
- **Data Type:** DOUBLE
- **Description:** The consolidated scope 1 and scope 2 emissions of an account that includes allocated scope 1 and scope 2 emissions of a related account that's a child or a partner account.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for the AnnualEmissionsInventory record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRecordLockedInd

- **Field API Name:** `IsRecordLockedInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the annual emissions inventory record and the associated carbon footprint records are locked for editing.

### IsRecordLockedInternalInd

- **Field API Name:** `IsRecordLockedInternalInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the annual emissions inventory record and the associated carbon footprint records are locked for editing.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Annual Emissions Inventory record.

### RnwbleEnrgyUsgPctCmclBldPercentage

- **Field API Name:** `ssot__RnwbleEnrgyUsgPctCmclBldPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of renewable energy used for the total electricity consumption of all Cmcl Blds that are related to the carbon footprint record or the override value.

### RnwblEnrgyPctCmclBldOvridePercentage

- **Field API Name:** `ssot__RnwblEnrgyPctCmclBldOvridePercentage__c`
- **Data Type:** PERCENT
- **Description:** The emissions value entered to override the value of the Cmcl Bld renewable energy percentage.

### RnwblEnrgyPctDataCtrOvridePercentage

- **Field API Name:** `ssot__RnwblEnrgyPctDataCtrOvridePercentage__c`
- **Data Type:** PERCENT
- **Description:** The emissions value entered to override the value of the data centers renewable energy percentage.

### RnwblEnrgyUsgPctDataCtrPercentage

- **Field API Name:** `ssot__RnwblEnrgyUsgPctDataCtrPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of renewable energy used for the total electricity consumption of all data centers that are related to the carbon footprint record or the override value.

### Scope1EmissionsDataCenterNumber

- **Field API Name:** `ssot__Scope1EmissionsDataCenterNumber__c`
- **Data Type:** DOUBLE
- **Description:** The scope 1 emissions from data centers. The value is calculated based on the data center emissions in the related carbon footprint record or the override value.

### Scope1EmissionsFleetVehicleNumber

- **Field API Name:** `ssot__Scope1EmissionsFleetVehicleNumber__c`
- **Data Type:** DOUBLE
- **Description:** The scope 1 emissions from fleet vehicles. The value is calculated based on the fleet vehicle emissions in the related carbon footprint record or the override value.

### Scope1EmissionsPrivateJetNumber

- **Field API Name:** `ssot__Scope1EmissionsPrivateJetNumber__c`
- **Data Type:** DOUBLE
- **Description:** The scope 1 emissions from private jets. The value is calculated based on the private jet emissions in the related carbon footprint record or the override value.

### Scope1EmssnCmclBldOvrideNumber

- **Field API Name:** `ssot__Scope1EmssnCmclBldOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the scope 1 emissions from Cmcl Bld.

### Scope1EmssnDataCentersOvrideNumber

- **Field API Name:** `ssot__Scope1EmssnDataCentersOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the scope 1 emissions from data centers.

### Scope1EmssnPrivateJetsOvrideNumber

- **Field API Name:** `ssot__Scope1EmssnPrivateJetsOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the scope 1 emissions from private jets.

### Scope2EmissionsFleetVehiclesNumber

- **Field API Name:** `ssot__Scope2EmissionsFleetVehiclesNumber__c`
- **Data Type:** DOUBLE
- **Description:** The scope 2 emissions from fleet vehicles. The value is calculated based on the fleet vehicle emissions in the related carbon footprint record or the override value.

### Scope2EmissionsPrivateJetNumber

- **Field API Name:** `ssot__Scope2EmissionsPrivateJetNumber__c`
- **Data Type:** DOUBLE
- **Description:** The scope 2 emissions from private jets. The value is calculated based on the private jets emissions in the related carbon footprint record or the override value.

### Scope2EmissionsType

- **Field API Name:** `ssot__Scope2EmissionsType__c`
- **Data Type:** TEXT
- **Description:** The type of the scope 2 emissions.

### Scope2LocBasedEmssnCmclBldNumber

- **Field API Name:** `ssot__Scope2LocBasedEmssnCmclBldNumber__c`
- **Data Type:** DOUBLE
- **Description:** The scope 2 emissions from Cmcl Bld. The value is calculated based on the location-based Cmcl Bld emissions in the related carbon footprint record or the override value.

### Scope2LocBasedEmssnDataCtrNumber

- **Field API Name:** `ssot__Scope2LocBasedEmssnDataCtrNumber__c`
- **Data Type:** DOUBLE
- **Description:** The scope 2 emissions from data centers. The value is calculated based on the location-based data center emissions in the related carbon footprint record or the override value.

### Scope2MarketBasedEmssnCmclBldNumber

- **Field API Name:** `ssot__Scope2MarketBasedEmssnCmclBldNumber__c`
- **Data Type:** DOUBLE
- **Description:** The scope 2 emissions from Cmcl Bld. The value is calculated based on the market-based commercial building emissions in the related carbon footprint record or the override value.

### Scope2MarketBasedEmssnDataCtrNumber

- **Field API Name:** `ssot__Scope2MarketBasedEmssnDataCtrNumber__c`
- **Data Type:** DOUBLE
- **Description:** The scope 2 emissions from data centers. The value is calculated based on the market-based data center emissions in the related carbon footprint record or the override value.

### Scope3EmissionsPercentage

- **Field API Name:** `ssot__Scope3EmissionsPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of scope 3 emissions out of the total emissions.

### Scope3EmissionsType

- **Field API Name:** `Scope3EmissionsType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of scope 3 emissions. The default value is LocationBased. Possible values are: The default value is

### Scope3EmssnBusinessTravelNumber

- **Field API Name:** `ssot__Scope3EmssnBusinessTravelNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from business travel that's included in category 6 of the related carbon footprint record or the override values.

### Scope3EmssnBusTravelPercentage

- **Field API Name:** `ssot__Scope3EmssnBusTravelPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of scope 3 emissions from business travel out of the total scope 3 emissions.

### Scope3EmssnCapitalGoodNumber

- **Field API Name:** `ssot__Scope3EmssnCapitalGoodNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the production of capital goods that's included in category 2 of the related carbon footprint record or the override value.

### Scope3EmssnCapitalGoodsOvrideNumber

- **Field API Name:** `ssot__Scope3EmssnCapitalGoodsOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 3 emissions from the production of capital goods.

### Scope3EmssnCapitalGoodsPercentage

- **Field API Name:** `ssot__Scope3EmssnCapitalGoodsPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of scope 3 emissions from the production of capital goods out of the total scope 3 emissions.

### Scope3EmssnCmclBldOvrideNumber

- **Field API Name:** `ssot__Scope3EmssnCmclBldOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 3 emissions from Cmcl Bld.

### Scope3EmssnCommercialBuildingNumber

- **Field API Name:** `ssot__Scope3EmssnCommercialBuildingNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from all Cmcl Blds in the related carbon footprint record or the override value.

### Scope3EmssnDataCenterNumber

- **Field API Name:** `ssot__Scope3EmssnDataCenterNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from all data centers in the related carbon footprint record or the override value.

### Scope3EmssnDataCentersOvrideNumber

- **Field API Name:** `ssot__Scope3EmssnDataCentersOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 3 emissions from data centers.

### Scope3EmssnDnstrmTrnspDstrPercentage

- **Field API Name:** `ssot__Scope3EmssnDnstrmTrnspDstrPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of scope 3 emissions from the transportation and distribution of downstream leased assets out of the total scope 3 emissions.

### Scope3EmssnEmpCommutingOvrideNumber

- **Field API Name:** `ssot__Scope3EmssnEmpCommutingOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 3 emissions from the transportation of employees.

### Scope3EmssnEmpCommutingPercentage

- **Field API Name:** `ssot__Scope3EmssnEmpCommutingPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of scope 3 emissions from the transportation of employees out of the total scope 3 emissions.

### Scope3EmssnEmployeeCommutingNumber

- **Field API Name:** `ssot__Scope3EmssnEmployeeCommutingNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the transportation of employees that's included in category 7 of the related carbon footprint record or the override value.

### Scope3EmssnFleetVehicleNumber

- **Field API Name:** `ssot__Scope3EmssnFleetVehicleNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from all fleet vehicles in the related carbon footprint record or the override value.

### Scope3EmssnFranchiseNumber

- **Field API Name:** `ssot__Scope3EmssnFranchiseNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the operation of franchises that's included in category 14 of the related carbon footprint record or the override value.

### Scope3EmssnFranchisesOverrideNumber

- **Field API Name:** `ssot__Scope3EmssnFranchisesOverrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 3 emissions from the operation of franchises.

### Scope3EmssnFranchisesPercentage

- **Field API Name:** `ssot__Scope3EmssnFranchisesPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of scope 3 emissions from the operation of franchises out of the total scope 3 emissions.

### Scope3EmssnInvestmentNumber

- **Field API Name:** `ssot__Scope3EmssnInvestmentNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from investment that's included in category 15 of the related carbon footprint record or the override value.

### Scope3EmssnInvestmentsOverrideNumber

- **Field API Name:** `ssot__Scope3EmssnInvestmentsOverrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 3 emissions from investments.

### Scope3EmssnInvestmentsPercentage

- **Field API Name:** `ssot__Scope3EmssnInvestmentsPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of scope 3 emissions from investments out of the total scope 3 emissions.

### Scope3EmssnPrivateJetNumber

- **Field API Name:** `ssot__Scope3EmssnPrivateJetNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from all private jets in the related carbon footprint record or the override value.

### Scope3EmssnUseOfSoldPrdctPercentage

- **Field API Name:** `ssot__Scope3EmssnUseOfSoldPrdctPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of scope 3 emissions from uncategorized sources out of the total scope 3 emissions.

### Scope3EmssnUseOfSoldProductNumber

- **Field API Name:** `ssot__Scope3EmssnUseOfSoldProductNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the use of sold products and services that's included in category 11 of the related carbon footprint record or the override value.

### Scope3EmssnWasteGenInOperNumber

- **Field API Name:** `ssot__Scope3EmssnWasteGenInOperNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the treatment and disposal of generated waste that's included in category 5 of the related carbon footprint record or the override value.

### Scope3UncategorizedEmissionNumber

- **Field API Name:** `ssot__Scope3UncategorizedEmissionNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from uncategorized sources in the related carbon footprint record or the override value.

### Scp1EmssnFleetVehiclesOvrideNumber

- **Field API Name:** `ssot__Scp1EmssnFleetVehiclesOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the scope 1 emissions from fleet vehicles.

### Scp1EmssnWstGenInTco2eNumber

- **Field API Name:** `ssot__Scp1EmssnWstGenInTco2eNumber__c`
- **Data Type:** DOUBLE
- **Description:** The scope 1 emissions from the company's generated waste that's calculated based on the waste related emissions in the related waste footprint record or the override value.

### Scp1EmssnWstGenOvrideInTco2eNumber

- **Field API Name:** `ssot__Scp1EmssnWstGenOvrideInTco2eNumber__c`
- **Data Type:** DOUBLE
- **Description:** The value to override the scope 1 emissions from company's generated waste.

### Scp2EmssnFleetVehiclesOvrideNumber

- **Field API Name:** `ssot__Scp2EmssnFleetVehiclesOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the scope 2 emissions from fleet vehicles.

### Scp2EmssnPrivateJetsOvrideNumber

- **Field API Name:** `ssot__Scp2EmssnPrivateJetsOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the scope 2 emissions from private jets.

### Scp2LocBsdEmssnCmclBldOvrideNumber

- **Field API Name:** `ssot__Scp2LocBsdEmssnCmclBldOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the scope 2 location-based emissions from Cmcl Bld.

### Scp2LocBsdEmssnDataCtrOvrideNumber

- **Field API Name:** `ssot__Scp2LocBsdEmssnDataCtrOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the scope 2 location-based emissions from data centers.

### Scp2MktBsdEmssnCmclBldOvrideNumber

- **Field API Name:** `ssot__Scp2MktBsdEmssnCmclBldOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the scope 2 market-based emissions from Cmcl Bld.

### Scp2MktBsdEmssnDataCtrOvrideNumber

- **Field API Name:** `ssot__Scp2MktBsdEmssnDataCtrOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the scope 2 market-based emissions from data centers.

### Scp3EmssnBusinessTravelOvrideNumber

- **Field API Name:** `ssot__Scp3EmssnBusinessTravelOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 3 emissions from business travel.

### Scp3EmssnDnstrmLeasedAssetNumber

- **Field API Name:** `ssot__Scp3EmssnDnstrmLeasedAssetNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from downstream leased assets that's included in category 13 of the related carbon footprint record or the override value.

### Scp3EmssnDnstrmLeasedAssetPercentage

- **Field API Name:** `ssot__Scp3EmssnDnstrmLeasedAssetPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of scope 3 emissions from downstream leased assets out of the total scope 3 emissions.

### Scp3EmssnDnstrmLeasedAstOvrideNumber

- **Field API Name:** `ssot__Scp3EmssnDnstrmLeasedAstOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 3 emissions from downstream leased assets.

### Scp3EmssnDnstrmTrnspDstrOvrideNumber

- **Field API Name:** `ssot__Scp3EmssnDnstrmTrnspDstrOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 3 emissions from the transportation and distribution of downstream assets.

### Scp3EmssnDownstreamTrnspDstrNumber

- **Field API Name:** `ssot__Scp3EmssnDownstreamTrnspDstrNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the transportation and distribution of downstream assets that's  included in category 9 of the related carbon footprint record or the override value.

### Scp3EmssnEolSoldPrdctOvrideNumber

- **Field API Name:** `ssot__Scp3EmssnEolSoldPrdctOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 3 emissions from the end-of-life treatment of sold products.

### Scp3EmssnEolTreatOfSoldPrdctNumber

- **Field API Name:** `ssot__Scp3EmssnEolTreatOfSoldPrdctNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the end-of-life treatment of sold products that's included in category 12 of the related carbon footprint record or the override value.

### Scp3EmssnEolTreatSoldPrdctPercentage

- **Field API Name:** `ssot__Scp3EmssnEolTreatSoldPrdctPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of scope 3 emissions from the end-of-life treatment of sold products out of the total scope 3 emissions.

### Scp3EmssnFleetVehiclesOvrideNumber

- **Field API Name:** `ssot__Scp3EmssnFleetVehiclesOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 3 emissions from fleet vehicles.

### Scp3EmssnFuelEnergyActivityNumber

- **Field API Name:** `ssot__Scp3EmssnFuelEnergyActivityNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the production of fuel and energy that's included in category 3 of the related carbon footprint record or the override values.

### Scp3EmssnFuelEnrgyActivityPercentage

- **Field API Name:** `ssot__Scp3EmssnFuelEnrgyActivityPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of scope 3 emissions from the production of fuel and energy out of the total scope 3 emissions.

### Scp3EmssnFuelEnrgyActvtyOvrideNumber

- **Field API Name:** `ssot__Scp3EmssnFuelEnrgyActvtyOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 3 emissions from the production of fuel and energy.

### Scp3EmssnPrivateJetsOvrideNumber

- **Field API Name:** `ssot__Scp3EmssnPrivateJetsOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 3 emissions from private jets.

### Scp3EmssnProcSoldPrdctOverrideNumber

- **Field API Name:** `ssot__Scp3EmssnProcSoldPrdctOverrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 3 emissions from the processing of sold products.

### Scp3EmssnProcSoldProductNumber

- **Field API Name:** `ssot__Scp3EmssnProcSoldProductNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the processing of sold products that's included in category 10 of the related carbon footprint record or the override value.

### Scp3EmssnProcSoldProductsPercentage

- **Field API Name:** `ssot__Scp3EmssnProcSoldProductsPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of scope 3 emissions from the processing of sold products out of the total scope 3 emissions.

### Scp3EmssnPurchGoodsAndServiceNumber

- **Field API Name:** `ssot__Scp3EmssnPurchGoodsAndServiceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The scope 3 emissions from the production of purchased goods and services that's included in category 1 of the related carbon footprint record or the relevant override value.

### Scp3EmssnPurchGoodsAndSrvcsPct

- **Field API Name:** `ssot__Scp3EmssnPurchGoodsAndSrvcsPct__c`
- **Data Type:** PERCENT
- **Description:** The percentage of scope 3 emissions from the production of purchased goods and services out of the total scope 3 emissions.

### Scp3EmssnPurchGoodsSrvcsOvrideNumber

- **Field API Name:** `ssot__Scp3EmssnPurchGoodsSrvcsOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 3 emissions from the production of purchased goods and services.

### Scp3EmssnUpstreamLeasedAssetsNumber

- **Field API Name:** `ssot__Scp3EmssnUpstreamLeasedAssetsNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the operation of upstream leased assets that's included in category 8 of the related carbon footprint record or the override value.

### Scp3EmssnUpstreamTrnspDstrNumber

- **Field API Name:** `ssot__Scp3EmssnUpstreamTrnspDstrNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions from the transportation and distribution of upstream leased assets that's included in category 4 of the related carbon footprint record or the override value.

### Scp3EmssnUpstrmLeasedAsstPercentage

- **Field API Name:** `ssot__Scp3EmssnUpstrmLeasedAsstPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of scope 3 emissions from the operation of upstream leased assets out of the total scope 3 emissions.

### Scp3EmssnUpstrmLeasedAstOvrideNumber

- **Field API Name:** `ssot__Scp3EmssnUpstrmLeasedAstOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 3 emissions from the operation of upstream leased assets.

### Scp3EmssnUpstrmTrnspDstrOvrideNumber

- **Field API Name:** `ssot__Scp3EmssnUpstrmTrnspDstrOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 3 emissions from the transportation and distribution of upstream leased assets.

### Scp3EmssnUpstrmTrnspDstrPercentage

- **Field API Name:** `ssot__Scp3EmssnUpstrmTrnspDstrPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of scope 3 emissions from the transportation and distribution of upstream leased assets out of the total scope 3 emissions.

### Scp3EmssnUseOfSoldPrdctOvrideNumber

- **Field API Name:** `ssot__Scp3EmssnUseOfSoldPrdctOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 3 emissions from the use of sold products and services.

### Scp3EmssnWasteGenInOperOvrideNumber

- **Field API Name:** `ssot__Scp3EmssnWasteGenInOperOvrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 3 emissions from the treatment and disposal of generated waste.

### Scp3EmssnWasteGenInOperPercentage

- **Field API Name:** `ssot__Scp3EmssnWasteGenInOperPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of scope 3 emissions from the treatment and disposal of generated waste out of the total scope 3 emissions.

### Scp3MktEmssnFuelEnrgyQty

- **Field API Name:** `Scp3MktEmssnFuelEnrgyQty__c`
- **Data Type:** DOUBLE
- **Description:** The market-based emissions, measured in metric tons, that occur upstream from a company's direct use of energy, such as the extraction, refining, production, transmission, and transport of fuels.

### Scp3MktFuelEnrgyOverrideQty

- **Field API Name:** `Scp3MktFuelEnrgyOverrideQty__c`
- **Data Type:** DOUBLE
- **Description:** The scope 3 market-based emissions, measured in metric tons, that override the emissions from producing fuel and energy.

### Scp3UncatEmssnOverridePercentage

- **Field API Name:** `ssot__Scp3UncatEmssnOverridePercentage__c`
- **Data Type:** PERCENT
- **Description:** The emissions value entered to override the value of the total scope 3 emissions from uncategorized sources.

### Scp3UncatgEmssnPercentage

- **Field API Name:** `ssot__Scp3UncatgEmssnPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of scope 3 emissions from uncategorized sources out of the total scope 3 emissions.

### SuplScope3EmssnPercentage

- **Field API Name:** `ssot__SuplScope3EmssnPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of supplemental scope 3 emissions out of the total scope 3 emissions.

### TotalAllocEmissionsInTco2eNumber

- **Field API Name:** `ssot__TotalAllocEmissionsInTco2eNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total emissions allocated to the inventory of an account.

### TotalEmissionsPercentage

- **Field API Name:** `ssot__TotalEmissionsPercentage__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 1, 2, and 3 emissions.

### TotalScope1And2EmissionsNumber

- **Field API Name:** `ssot__TotalScope1And2EmissionsNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 1 and 2 emissions of the related carbon footprint record.

### TotalScope1EmissionsOverrideNumber

- **Field API Name:** `ssot__TotalScope1EmissionsOverrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 1 emissions.

### TotalScope1EmissionsQty

- **Field API Name:** `TotalScope1EmissionsQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 1 emissions from all the related energy use records and the supplemental emissions from the related carbon footprint record or the override value.

### TotalScope2EmissionsOverrideNumber

- **Field API Name:** `ssot__TotalScope2EmissionsOverrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 2 emissions.

### TotalScope2EmissionsQty

- **Field API Name:** `TotalScope2EmissionsQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 2 emissions from all the related energy use records and the supplemental emissions from the related carbon footprint record or the override value.

### TotalScope3EmissionsQty

- **Field API Name:** `TotalScope3EmissionsQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions of the related carbon footprint record that's calculated based on categorized, uncategorized, and supplemental scope 3 emissions or the override value.

### TotalScope3EmssnOverrideNumber

- **Field API Name:** `ssot__TotalScope3EmssnOverrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total scope 3 emissions.

### TotalSuplScope3EmssnOverrideNumber

- **Field API Name:** `ssot__TotalSuplScope3EmssnOverrideNumber__c`
- **Data Type:** DOUBLE
- **Description:** The emissions value entered to override the value of the total supplemental scope 3 emissions.

### TotalSuplScp3EmssnNumber

- **Field API Name:** `ssot__TotalSuplScp3EmssnNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total supplemental scope 3 emissions from the related carbon footprint record or the override value.

### TotScope2LocBasedEmssnQty

- **Field API Name:** `TotScope2LocBasedEmssnQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 2 location-based emissions from all the related records or the override value.

### TotScope2MarketBsdEmssnQty

- **Field API Name:** `TotScope2MarketBsdEmssnQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 2 market-based emissions from all the related records or the override value.

### UniqueIdxTxt

- **Field API Name:** `UniqueIdxTxt__c`
- **Data Type:** TEXT
- **Description:** The unique index for this record. This field is available in API version 57.0 and later.

### Year

- **Field API Name:** `ssot__Year__c`
- **Data Type:** TEXT
- **Description:** The year the inventory data for carbon emissions corresponds to.
