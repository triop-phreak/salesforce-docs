---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba203082da31a48d6055cea77b0ac8ee67b77df89c9faf14ac582d483d693b07
title: Climate Chg Emssn Finc Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-climatechgemssnfincsummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-climatechgemssnfincsummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a87d8fb5411bee9710925ec384ac5d5293bbe7c6d1f53881060d27682eef0f8
products:
  - Data 360
---
# Climate Chg Emssn Finc Summary DMO

Represents the emissions and financial information that a company discloses as part of ESRS E1 - Climate change.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ClimateChgEmssnFincSummary_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DisclsReportingPeriodId** has a FOREIGNKEY relationship with the [Disclosure Reporting Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-disclosurereportingperioddmo-dmo.md) `Id` field.
- **SubsidiaryAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClimateChgEmssnFincSummaryName](#climatechgemssnfincsummaryname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisclsReportingPeriodId](#disclsreportingperiodid)
- [E1BgnCo2EmssnNotScp2GhgQty](#e1bgnco2emssnnotscp2ghgqty)
- [E1BgnCo2EmssnScp1GhgEmssnQty](#e1bgnco2emssnscp1ghgemssnqty)
- [E1BgnEmssnCo2NotScp3GhgQty](#e1bgnemssnco2notscp3ghgqty)
- [E1CnsmpSelfGenNonFuelEnrgyQty](#e1cnsmpselfgennonfuelenrgyqty)
- [E1CptlExpClimateTrnstPlanAmt](#e1cptlexpclimatetrnstplanamt)
- [E1CptlExpCoalRelatedActvAmt](#e1cptlexpcoalrelatedactvamt)
- [E1CptlExpGasRelatedActivitiesAmt](#e1cptlexpgasrelatedactivitiesamt)
- [E1CptlExpOilRelatedActivitiesAmt](#e1cptlexpoilrelatedactivitiesamt)
- [E1CrbnPrcMtrcTonneGhgEmssnQty](#e1crbnprcmtrctonneghgemssnqty)
- [E1DateAdoptionTransitionPlanDt](#e1dateadoptiontransitionplandt)
- [E1DateCrbnCrValChnPlnCanceledDt](#e1datecrbncrvalchnplncanceleddt)
- [E1FuelCnsmpRenewableSrcQty](#e1fuelcnsmprenewablesrcqty)
- [E1NetRevenueAmt](#e1netrevenueamt)
- [E1NetRevenueCalcGhgIntensityAmt](#e1netrevenuecalcghgintensityamt)
- [E1NetRevHighClimateImpcSctrAmt](#e1netrevhighclimateimpcsctramt)
- [E1NetRevNonHighClimateImpSctrAmt](#e1netrevnonhighclimateimpsctramt)
- [E1NetRevOthrCalcGhgIntensityAmt](#e1netrevothrcalcghgintensityamt)
- [E1OpExpenseClimateTrnstPlanAmt](#e1opexpenseclimatetrnstplanamt)
- [E1PctCntrEnrgyGnrnScp2EmssnPct](#e1pctcntrenrgygnrnscp2emssnpct)
- [E1PctCntrInstrScope2GhgEmssnPct](#e1pctcntrinstrscope2ghgemssnpct)
- [E1PctCntrPurchEnrgyScp2EmssnPct](#e1pctcntrpurchenrgyscp2emssnpct)
- [E1PctCrbnCrProjEuropeanUnionPct](#e1pctcrbncrprojeuropeanunionpct)
- [E1PctCrbnCrQualCoresAdjPct](#e1pctcrbncrqualcoresadjpct)
- [E1PctGhgScp3CalcPrimaryDataPct](#e1pctghgscp3calcprimarydatapct)
- [E1PctMktBsdScp2GhgEmssnElectrPct](#e1pctmktbsdscp2ghgemssnelectrpct)
- [E1PctScp1GhgEmssnIntrCrbnPrcPct](#e1pctscp1ghgemssnintrcrbnprcpct)
- [E1PctScp1GhgEmssnRegltTrdSchmPct](#e1pctscp1ghgemssnreglttrdschmpct)
- [E1PctScp2GhgEmssnIntrCrbnPrcPct](#e1pctscp2ghgemssnintrcrbnprcpct)
- [E1PctScp3GhgEmssnIntrCrbnPrcPct](#e1pctscp3ghgemssnintrcrbnprcpct)
- [E1Sbm3DateResilienceAnlysDt](#e1sbm3dateresilienceanlysdt)
- [E1TotEnrgyCnsmpHighImpcSctrQty](#e1totenrgycnsmphighimpcsctrqty)
- [Gov3PctRemunLnkClimateCsdnPct](#gov3pctremunlnkclimatecsdnpct)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [SubsidiaryAccountId](#subsidiaryaccountid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClimateChgEmssnFincSummaryName

- **Field API Name:** `ClimateChgEmssnFincSummaryName__c`
- **Data Type:** TEXT
- **Description:** The name of the climate change emissions and financial summary record.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** A description of the climate change emissions and financial summary.

### DisclsReportingPeriodId

- **Field API Name:** `DisclsReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** The disclosure reporting period associated with the climate change emissions and financial summary.

### E1BgnCo2EmssnNotScp2GhgQty

- **Field API Name:** `E1BgnCo2EmssnNotScp2GhgQty__c`
- **Data Type:** DOUBLE
- **Description:** The biogenic CO2 emissions from the combustion or biodegradation of biomass that aren't included in Scope 2 GHG emissions.

### E1BgnCo2EmssnScp1GhgEmssnQty

- **Field API Name:** `E1BgnCo2EmssnScp1GhgEmssnQty__c`
- **Data Type:** DOUBLE
- **Description:** The biogenic CO2 emissions from the combustion or biodegradation of biomass that aren't included in Scope 1 GHG emissions.

### E1BgnEmssnCo2NotScp3GhgQty

- **Field API Name:** `E1BgnEmssnCo2NotScp3GhgQty__c`
- **Data Type:** DOUBLE
- **Description:** The biogenic CO2 emissions from the combustion or biodegradation of biomass that occur in the value chain and aren't included in Scope 3 GHG emissions.

### E1CnsmpSelfGenNonFuelEnrgyQty

- **Field API Name:** `E1CnsmpSelfGenNonFuelEnrgyQty__c`
- **Data Type:** DOUBLE
- **Description:** The consumption of self-generated non-fuel renewable energy, in megawatt-hours (MWh).

### E1CptlExpClimateTrnstPlanAmt

- **Field API Name:** `E1CptlExpClimateTrnstPlanAmt__c`
- **Data Type:** DOUBLE
- **Description:** The capital expenditure (CapEx) allocated to the action plan for aligning the company's economic activities with the EU Taxonomy Regulation.

### E1CptlExpCoalRelatedActvAmt

- **Field API Name:** `E1CptlExpCoalRelatedActvAmt__c`
- **Data Type:** DOUBLE
- **Description:** The capital expenditure (CapEx) for coal-related activities allocated to the action plan for aligning the company's economic activities with the EU Taxonomy Regulation.

### E1CptlExpGasRelatedActivitiesAmt

- **Field API Name:** `E1CptlExpGasRelatedActivitiesAmt__c`
- **Data Type:** DOUBLE
- **Description:** The capital expenditure (CapEx) for gas-related activities allocated to the action plan for aligning the company's economic activities with the EU Taxonomy Regulation.

### E1CptlExpOilRelatedActivitiesAmt

- **Field API Name:** `E1CptlExpOilRelatedActivitiesAmt__c`
- **Data Type:** DOUBLE
- **Description:** The capital expenditure (CapEx) for oil-related activities allocated to the action plan for aligning the company's economic activities with the EU Taxonomy Regulation.

### E1CrbnPrcMtrcTonneGhgEmssnQty

- **Field API Name:** `E1CrbnPrcMtrcTonneGhgEmssnQty__c`
- **Data Type:** DOUBLE
- **Description:** The carbon price applied per metric tonne of GHG emissions.

### E1DateAdoptionTransitionPlanDt

- **Field API Name:** `E1DateAdoptionTransitionPlanDt__c`
- **Data Type:** DATEONLY
- **Description:** The date when the transition plan was adopted, for companies that haven't yet adopted a transition plan.

### E1DateCrbnCrValChnPlnCanceledDt

- **Field API Name:** `E1DateCrbnCrValChnPlnCanceledDt__c`
- **Data Type:** DATEONLY
- **Description:** The date when carbon credits outside the value chain are planned to be canceled.

### E1FuelCnsmpRenewableSrcQty

- **Field API Name:** `E1FuelCnsmpRenewableSrcQty__c`
- **Data Type:** DOUBLE
- **Description:** The fuel consumption from renewable sources, including biomass, in megawatt-hours (MWh).

### E1NetRevenueAmt

- **Field API Name:** `E1NetRevenueAmt__c`
- **Data Type:** DOUBLE
- **Description:** The net revenue as reported in the financial statements.

### E1NetRevenueCalcGhgIntensityAmt

- **Field API Name:** `E1NetRevenueCalcGhgIntensityAmt__c`
- **Data Type:** DOUBLE
- **Description:** The net revenue used to calculate GHG intensity.

### E1NetRevHighClimateImpcSctrAmt

- **Field API Name:** `E1NetRevHighClimateImpcSctrAmt__c`
- **Data Type:** DOUBLE
- **Description:** The net revenue from activities in high climate impact sectors. This value is the denominator in the calculation of the energy intensity from activities in high climate impact sectors.

### E1NetRevNonHighClimateImpSctrAmt

- **Field API Name:** `E1NetRevNonHighClimateImpSctrAmt__c`
- **Data Type:** DOUBLE
- **Description:** The net revenue from activities in sectors other than high climate impact sectors.

### E1NetRevOthrCalcGhgIntensityAmt

- **Field API Name:** `E1NetRevOthrCalcGhgIntensityAmt__c`
- **Data Type:** DOUBLE
- **Description:** The net revenue not used to calculate GHG intensity.

### E1OpExpenseClimateTrnstPlanAmt

- **Field API Name:** `E1OpExpenseClimateTrnstPlanAmt__c`
- **Data Type:** DOUBLE
- **Description:** The operating expenditure (OpEx) allocated to the action plan for aligning the company's economic activities with the EU Taxonomy Regulation.

### E1PctCntrEnrgyGnrnScp2EmssnPct

- **Field API Name:** `E1PctCntrEnrgyGnrnScp2EmssnPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of contractual instruments that are used for the sale and purchase of energy bundled with attributes about energy generation, in relation to Scope 2 GHG emissions.

### E1PctCntrInstrScope2GhgEmssnPct

- **Field API Name:** `E1PctCntrInstrScope2GhgEmssnPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of contractual instruments used to calculate Scope 2 GHG emissions.

### E1PctCntrPurchEnrgyScp2EmssnPct

- **Field API Name:** `E1PctCntrPurchEnrgyScp2EmssnPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of contractual instruments that are used for the sale and purchase of unbundled energy attribute claims, in relation to Scope 2 GHG emissions.

### E1PctCrbnCrProjEuropeanUnionPct

- **Field API Name:** `E1PctCrbnCrProjEuropeanUnionPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of carbon credits issued from projects in the European Union.

### E1PctCrbnCrQualCoresAdjPct

- **Field API Name:** `E1PctCrbnCrQualCoresAdjPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of carbon credits that qualify as a corresponding adjustment.

### E1PctGhgScp3CalcPrimaryDataPct

- **Field API Name:** `E1PctGhgScp3CalcPrimaryDataPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of Scope 3 GHG emissions calculated using primary data.

### E1PctMktBsdScp2GhgEmssnElectrPct

- **Field API Name:** `E1PctMktBsdScp2GhgEmssnElectrPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of market-based Scope 2 GHG emissions linked to purchased electricity bundled with instruments.

### E1PctScp1GhgEmssnIntrCrbnPrcPct

- **Field API Name:** `E1PctScp1GhgEmssnIntrCrbnPrcPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of gross Scope 1 GHG emissions covered by the internal carbon pricing scheme.

### E1PctScp1GhgEmssnRegltTrdSchmPct

- **Field API Name:** `E1PctScp1GhgEmssnRegltTrdSchmPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of Scope 1 GHG emissions from regulated emission trading schemes.

### E1PctScp2GhgEmssnIntrCrbnPrcPct

- **Field API Name:** `E1PctScp2GhgEmssnIntrCrbnPrcPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of gross Scope 2 GHG emissions covered by the internal carbon pricing scheme.

### E1PctScp3GhgEmssnIntrCrbnPrcPct

- **Field API Name:** `E1PctScp3GhgEmssnIntrCrbnPrcPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of gross Scope 3 GHG emissions covered by the internal carbon pricing scheme.

### E1Sbm3DateResilienceAnlysDt

- **Field API Name:** `E1Sbm3DateResilienceAnlysDt__c`
- **Data Type:** DATEONLY
- **Description:** The date when the resilience analysis was conducted.

### E1TotEnrgyCnsmpHighImpcSctrQty

- **Field API Name:** `E1TotEnrgyCnsmpHighImpcSctrQty__c`
- **Data Type:** DOUBLE
- **Description:** The total energy consumption from activities in high climate impact sectors, in megawatt-hours (MWh).

### Gov3PctRemunLnkClimateCsdnPct

- **Field API Name:** `Gov3PctRemunLnkClimateCsdnPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of recognized remuneration linked to climate-related considerations.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the climate change emissions and financial summary record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### SubsidiaryAccountId

- **Field API Name:** `SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** The account identified as the subsidiary company.
