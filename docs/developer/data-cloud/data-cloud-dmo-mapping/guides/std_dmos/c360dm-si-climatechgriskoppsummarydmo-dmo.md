---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c20cc8a29954fb0fc4fa172c10b05e5e3dc39d3a4e5def90815ad149d48a1b0
title: Climate Chg Risk Opp Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-climatechgriskoppsummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-climatechgriskoppsummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50410105c5699d97364f49220c5bf57359b4ffde879e5aa961571070d989275a
products:
  - Data 360
---
# Climate Chg Risk Opp Summary DMO

Represents the climate-related risks and opportunities that a company discloses as part of ESRS E1 - Climate change.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ClimateChgRiskOppSummary_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DisclsReportingPeriodId** has a FOREIGNKEY relationship with the [Disclosure Reporting Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-disclosurereportingperioddmo-dmo.md) `Id` field.
- **SubsidiaryAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClimateChgRiskOppSummaryName](#climatechgriskoppsummaryname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisclsReportingPeriodId](#disclsreportingperiodid)
- [E1AstAcutMtrlPhyRiskClimateChgCt](#e1astacutmtrlphyriskclimatechgct)
- [E1AstChrncMtrlPhyRiskClimateCt](#e1astchrncmtrlphyriskclimatect)
- [E1AstMtrlPhyRiskClimateChgCt](#e1astmtrlphyriskclimatechgct)
- [E1AstMtrlTrnstRiskBefMitgNbr](#e1astmtrltrnstriskbefmitgnbr)
- [E1CarrValRealEstAstEnrgyEfcyAmt](#e1carrvalrealestastenrgyefcyamt)
- [E1EstmtAmtPotStrandedAssetsAmt](#e1estmtamtpotstrandedassetsamt)
- [E1ExpcChgNetRevLowCarbonPrdctAmt](#e1expcchgnetrevlowcarbonprdctamt)
- [E1ExpcCostSavClimateChgAdptAmt](#e1expccostsavclimatechgadptamt)
- [E1ExpcCostSavClimateChgMitgAmt](#e1expccostsavclimatechgmitgamt)
- [E1GhgEmissionCostRate](#e1ghgemissioncostrate)
- [E1LiabMtrlTrnstRisksFinclStmtAmt](#e1liabmtrltrnstrisksfinclstmtamt)
- [E1NbrEmssnAllowRptPeriodQty](#e1nbremssnallowrptperiodqty)
- [E1NbrScp1GhgEmssnTrdSchemesQty](#e1nbrscp1ghgemssntrdschemesqty)
- [E1NetRevBusActvMtrlPhyRiskAmt](#e1netrevbusactvmtrlphyriskamt)
- [E1NetRevBusActvMtrlTranstRiskAmt](#e1netrevbusactvmtrltranstriskamt)
- [E1NetRevCoalRelatedActivitiesAmt](#e1netrevcoalrelatedactivitiesamt)
- [E1NetRevGasRelatedActivitiesAmt](#e1netrevgasrelatedactivitiesamt)
- [E1NetRevOilRelatedActivitiesAmt](#e1netrevoilrelatedactivitiesamt)
- [E1PctAstMtrlPhyRiskClimateChgPct](#e1pctastmtrlphyriskclimatechgpct)
- [E1PctAstMtrlRiskBefClimateChgPct](#e1pctastmtrlriskbefclimatechgpct)
- [E1PctAstMtrlTrnstRiskAddrMitgPct](#e1pctastmtrltrnstriskaddrmitgpct)
- [E1PctAstMtrlTrnstRiskBefMitgPct](#e1pctastmtrltrnstriskbefmitgpct)
- [E1PctNetRevBusActvMtrlPhyRiskPct](#e1pctnetrevbusactvmtrlphyriskpct)
- [E1PctNetRevBusMtrlTranstRiskPct](#e1pctnetrevbusmtrltranstriskpct)
- [E1PctNetRevCoalRelatedActvPct](#e1pctnetrevcoalrelatedactvpct)
- [E1PctNetRevGasRelatedActvPct](#e1pctnetrevgasrelatedactvpct)
- [E1PctNetRevOilRelatedActvPct](#e1pctnetrevoilrelatedactvpct)
- [E1PctStrandedAstMtrlTrnstRiskPct](#e1pctstrandedastmtrltrnstriskpct)
- [E1PotFtrLiabCrbnCrCancFutureAmt](#e1potftrliabcrbncrcancfutureamt)
- [E1PotMktSizeLowCarbonProductsAmt](#e1potmktsizelowcarbonproductsamt)
- [E1TotalAmountRealEstateAssetsAmt](#e1totalamountrealestateassetsamt)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [SubsidiaryAccountId](#subsidiaryaccountid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClimateChgRiskOppSummaryName

- **Field API Name:** `ClimateChgRiskOppSummaryName__c`
- **Data Type:** TEXT
- **Description:** The name of the climate change risk and opportunity summary record.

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
- **Description:** A description of the climate change risk and opportunity summary.

### DisclsReportingPeriodId

- **Field API Name:** `DisclsReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** The disclosure reporting period associated with the climate change risk and opportunity summary.

### E1AstAcutMtrlPhyRiskClimateChgCt

- **Field API Name:** `E1AstAcutMtrlPhyRiskClimateChgCt__c`
- **Data Type:** DOUBLE
- **Description:** The number of assets at acute material physical risk before climate change adaptation actions are considered.

### E1AstChrncMtrlPhyRiskClimateCt

- **Field API Name:** `E1AstChrncMtrlPhyRiskClimateCt__c`
- **Data Type:** DOUBLE
- **Description:** The number of assets at chronic material physical risk before climate change adaptation actions are considered.

### E1AstMtrlPhyRiskClimateChgCt

- **Field API Name:** `E1AstMtrlPhyRiskClimateChgCt__c`
- **Data Type:** DOUBLE
- **Description:** The number of assets at material physical risk before climate change adaptation actions are considered.

### E1AstMtrlTrnstRiskBefMitgNbr

- **Field API Name:** `E1AstMtrlTrnstRiskBefMitgNbr__c`
- **Data Type:** DOUBLE
- **Description:** The number of assets at material transition risk before climate change mitigation actions are considered.

### E1CarrValRealEstAstEnrgyEfcyAmt

- **Field API Name:** `E1CarrValRealEstAstEnrgyEfcyAmt__c`
- **Data Type:** DOUBLE
- **Description:** The carrying value of real estate assets by energy efficiency class.

### E1EstmtAmtPotStrandedAssetsAmt

- **Field API Name:** `E1EstmtAmtPotStrandedAssetsAmt__c`
- **Data Type:** DOUBLE
- **Description:** The estimated monetary amount of potentially stranded assets.

### E1ExpcChgNetRevLowCarbonPrdctAmt

- **Field API Name:** `E1ExpcChgNetRevLowCarbonPrdctAmt__c`
- **Data Type:** DOUBLE
- **Description:** The expected changes to net revenue from low-carbon products and services or adaptation solutions that the company has or may have access to.

### E1ExpcCostSavClimateChgAdptAmt

- **Field API Name:** `E1ExpcCostSavClimateChgAdptAmt__c`
- **Data Type:** DOUBLE
- **Description:** The expected cost savings from climate change adaptation actions.

### E1ExpcCostSavClimateChgMitgAmt

- **Field API Name:** `E1ExpcCostSavClimateChgMitgAmt__c`
- **Data Type:** DOUBLE
- **Description:** The expected cost savings from climate change mitigation actions.

### E1GhgEmissionCostRate

- **Field API Name:** `E1GhgEmissionCostRate__c`
- **Data Type:** DOUBLE
- **Description:** The GHG emission cost rate used to calculate monetized total GHG emissions and monetized Scope 1 and Scope 2 GHG emissions.

### E1LiabMtrlTrnstRisksFinclStmtAmt

- **Field API Name:** `E1LiabMtrlTrnstRisksFinclStmtAmt__c`
- **Data Type:** DOUBLE
- **Description:** The liabilities from material transition risks that may need to be recognized in the financial statements.

### E1NbrEmssnAllowRptPeriodQty

- **Field API Name:** `E1NbrEmssnAllowRptPeriodQty__c`
- **Data Type:** DOUBLE
- **Description:** The number of emission allowances stored at the beginning of the reporting period, carried over from previous allowances.

### E1NbrScp1GhgEmssnTrdSchemesQty

- **Field API Name:** `E1NbrScp1GhgEmssnTrdSchemesQty__c`
- **Data Type:** DOUBLE
- **Description:** The number of Scope 1 GHG emissions allowances within regulated emission trading schemes.

### E1NetRevBusActvMtrlPhyRiskAmt

- **Field API Name:** `E1NetRevBusActvMtrlPhyRiskAmt__c`
- **Data Type:** DOUBLE
- **Description:** The net revenue from business activities at material physical risk.

### E1NetRevBusActvMtrlTranstRiskAmt

- **Field API Name:** `E1NetRevBusActvMtrlTranstRiskAmt__c`
- **Data Type:** DOUBLE
- **Description:** The net revenue from business activities at material transition risk.

### E1NetRevCoalRelatedActivitiesAmt

- **Field API Name:** `E1NetRevCoalRelatedActivitiesAmt__c`
- **Data Type:** DOUBLE
- **Description:** The net revenue from customers operating in coal-related activities.

### E1NetRevGasRelatedActivitiesAmt

- **Field API Name:** `E1NetRevGasRelatedActivitiesAmt__c`
- **Data Type:** DOUBLE
- **Description:** The net revenue from customers operating in gas-related activities.

### E1NetRevOilRelatedActivitiesAmt

- **Field API Name:** `E1NetRevOilRelatedActivitiesAmt__c`
- **Data Type:** DOUBLE
- **Description:** The net revenue from customers operating in oil-related activities.

### E1PctAstMtrlPhyRiskClimateChgPct

- **Field API Name:** `E1PctAstMtrlPhyRiskClimateChgPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of assets at material physical risk addressed by climate change adaptation actions.

### E1PctAstMtrlRiskBefClimateChgPct

- **Field API Name:** `E1PctAstMtrlRiskBefClimateChgPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of assets at material physical risk before climate change adaptation actions are considered.

### E1PctAstMtrlTrnstRiskAddrMitgPct

- **Field API Name:** `E1PctAstMtrlTrnstRiskAddrMitgPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of assets at material transition risk addressed by climate change mitigation actions.

### E1PctAstMtrlTrnstRiskBefMitgPct

- **Field API Name:** `E1PctAstMtrlTrnstRiskBefMitgPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of assets at material transition risk before climate change mitigation actions are considered.

### E1PctNetRevBusActvMtrlPhyRiskPct

- **Field API Name:** `E1PctNetRevBusActvMtrlPhyRiskPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of net revenue from business activities at material physical risk.

### E1PctNetRevBusMtrlTranstRiskPct

- **Field API Name:** `E1PctNetRevBusMtrlTranstRiskPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of net revenue from business activities at material transition risk.

### E1PctNetRevCoalRelatedActvPct

- **Field API Name:** `E1PctNetRevCoalRelatedActvPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of net revenue from customers operating in coal-related activities.

### E1PctNetRevGasRelatedActvPct

- **Field API Name:** `E1PctNetRevGasRelatedActvPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of net revenue from customers operating in gas-related activities.

### E1PctNetRevOilRelatedActvPct

- **Field API Name:** `E1PctNetRevOilRelatedActvPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of net revenue from customers operating in oil-related activities.

### E1PctStrandedAstMtrlTrnstRiskPct

- **Field API Name:** `E1PctStrandedAstMtrlTrnstRiskPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of potentially stranded assets at material transition risk.

### E1PotFtrLiabCrbnCrCancFutureAmt

- **Field API Name:** `E1PotFtrLiabCrbnCrCancFutureAmt__c`
- **Data Type:** DOUBLE
- **Description:** The potential future liabilities associated with carbon credits planned to be canceled in the near future.

### E1PotMktSizeLowCarbonProductsAmt

- **Field API Name:** `E1PotMktSizeLowCarbonProductsAmt__c`
- **Data Type:** DOUBLE
- **Description:** The potential market size of low-carbon products and services or adaptation solutions that the company has or may have access to.

### E1TotalAmountRealEstateAssetsAmt

- **Field API Name:** `E1TotalAmountRealEstateAssetsAmt__c`
- **Data Type:** DOUBLE
- **Description:** The total carrying amount of real estate assets for which energy consumption is based on internal estimates.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the climate change risk and opportunity summary record.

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
