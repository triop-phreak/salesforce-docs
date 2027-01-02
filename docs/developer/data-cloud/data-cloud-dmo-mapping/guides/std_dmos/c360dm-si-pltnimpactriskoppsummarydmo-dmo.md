---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d247123785d2308096efae1f257bbb5802f4fc76c1ee1a6df1704252fdef3c91
title: Pltn Impact Risk Opp Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-pltnimpactriskoppsummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-pltnimpactriskoppsummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6ced3011c62efed7c96e1bb68da72d75016c15d80afd9a21ef61969e49d2776
products:
  - Data 360
---
# Pltn Impact Risk Opp Summary DMO

Represents the pollution impacts, risks, and opportunities that a company discloses as part of ESRS E3 - Water and marine resources.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PltnImpactRiskOppSummary_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DisclsReportingPeriodId** has a FOREIGNKEY relationship with the [Disclosure Reporting Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-disclosurereportingperioddmo-dmo.md) `Id` field.
- **SubsidiaryAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisclsReportingPeriodId](#disclsreportingperiodid)
- [E2AmountSbstncCncrnHazardClsQty](#e2amountsbstnccncrnhazardclsqty)
- [E2AmountSbstncCncrnProcuredQty](#e2amountsbstnccncrnprocuredqty)
- [E2AmtSbstncCncrnEmssnHzrdClsQty](#e2amtsbstnccncrnemssnhzrdclsqty)
- [E2AmtSbstncCncrnEmssnPrdctQty](#e2amtsbstnccncrnemssnprdctqty)
- [E2AmtSbstncCncrnPartPrdctHzrdQty](#e2amtsbstnccncrnpartprdcthzrdqty)
- [E2AmtSbstncCncrnPrdctHzrdClsQty](#e2amtsbstnccncrnprdcthzrdclsqty)
- [E2AmtSbstncCncrnSrvcsHzrdQty](#e2amtsbstnccncrnsrvcshzrdqty)
- [E2AmtSbstncHighCncrnEmssnHzrdQty](#e2amtsbstnchighcncrnemssnhzrdqty)
- [E2AmtSbstncHighCncrnPartHzrdQty](#e2amtsbstnchighcncrnparthzrdqty)
- [E2AmtSbstncHighCncrnPrdctHzrdQty](#e2amtsbstnchighcncrnprdcthzrdqty)
- [E2AmtSbstncHighCncrnSrvcsHzrdQty](#e2amtsbstnchighcncrnsrvcshzrdqty)
- [E2AntcpFinclEffMaterialRisksAmt](#e2antcpfincleffmaterialrisksamt)
- [E2CptlExpIncidentsDepositsAmt](#e2cptlexpincidentsdepositsamt)
- [E2EmissionsAirPollutantQty](#e2emissionsairpollutantqty)
- [E2EmissionsSoilPollutantQty](#e2emissionssoilpollutantqty)
- [E2EmissionsWaterPollutantQty](#e2emissionswaterpollutantqty)
- [E2OpExpIncidentsDepositsAmt](#e2opexpincidentsdepositsamt)
- [E2PctEmssnPolutSoilWtrRiskPct](#e2pctemssnpolutsoilwtrriskpct)
- [E2PctEmssnPolutSoilWtrStrssPct](#e2pctemssnpolutsoilwtrstrsspct)
- [E2PctEmssnPolutWtrAreaWtrRiskPct](#e2pctemssnpolutwtrareawtrriskpct)
- [E2PctNetRevSrvcsSbstncCncrnPct](#e2pctnetrevsrvcssbstnccncrnpct)
- [E2PctNetRevSvcSbstncHighCncrnPct](#e2pctnetrevsvcsbstnchighcncrnpct)
- [E2PctPolutWtrAreaWtrStrssPct](#e2pctpolutwtrareawtrstrsspct)
- [E2PrvsnEnvPrtcRemediationCostAmt](#e2prvsnenvprtcremediationcostamt)
- [E2TotSbstncHighCncrnPrdctHzrdQty](#e2totsbstnchighcncrnprdcthzrdqty)
- [E2TotSbtncHighCncrnGenHzrdClsQty](#e2totsbtnchighcncrngenhzrdclsqty)
- [E3AntcpFinclEffMtrlRiskOppWtrQty](#e3antcpfincleffmtrlriskoppwtrqty)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DisclsReportingPeriodId](#kq_disclsreportingperiodid)
- [KQ_Id](#kq_id)
- [KQ_SubsidiaryAccountId](#kq_subsidiaryaccountid)
- [PltnImpactRiskOppSummaryName](#pltnimpactriskoppsummaryname)
- [SubsidiaryAccountId](#subsidiaryaccountid)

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

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** A description of the pollution impact, risk, and opportunity summary.

### DisclsReportingPeriodId

- **Field API Name:** `DisclsReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** The disclosure reporting period that the pollution impact, risk, and opportunity summary applies to.

### E2AmountSbstncCncrnHazardClsQty

- **Field API Name:** `E2AmountSbstncCncrnHazardClsQty__c`
- **Data Type:** DOUBLE
- **Description:** The total amount of substances of concern that are generated or used during production, or that are procured, by main hazard class.

### E2AmountSbstncCncrnProcuredQty

- **Field API Name:** `E2AmountSbstncCncrnProcuredQty__c`
- **Data Type:** DOUBLE
- **Description:** The total amount of substances of concern that are generated or used during production or that are procured.

### E2AmtSbstncCncrnEmssnHzrdClsQty

- **Field API Name:** `E2AmtSbstncCncrnEmssnHzrdClsQty__c`
- **Data Type:** DOUBLE
- **Description:** The amount of substances of concern that leave facilities as emissions, by main hazard class.

### E2AmtSbstncCncrnEmssnPrdctQty

- **Field API Name:** `E2AmtSbstncCncrnEmssnPrdctQty__c`
- **Data Type:** DOUBLE
- **Description:** The total amount of substances of concern that leave facilities as emissions, as products, or as part of products or services.

### E2AmtSbstncCncrnPartPrdctHzrdQty

- **Field API Name:** `E2AmtSbstncCncrnPartPrdctHzrdQty__c`
- **Data Type:** DOUBLE
- **Description:** The amount of substances of concern that leave facilities as part of products, by main hazard class.

### E2AmtSbstncCncrnPrdctHzrdClsQty

- **Field API Name:** `E2AmtSbstncCncrnPrdctHzrdClsQty__c`
- **Data Type:** DOUBLE
- **Description:** The amount of substances of concern that leave facilities as products, by main hazard class.

### E2AmtSbstncCncrnSrvcsHzrdQty

- **Field API Name:** `E2AmtSbstncCncrnSrvcsHzrdQty__c`
- **Data Type:** DOUBLE
- **Description:** The amount of substances of concern that leave facilities as services, by main hazard class.

### E2AmtSbstncHighCncrnEmssnHzrdQty

- **Field API Name:** `E2AmtSbstncHighCncrnEmssnHzrdQty__c`
- **Data Type:** DOUBLE
- **Description:** The amount of substances of very high concern that leave facilities as emissions, by main hazard class.

### E2AmtSbstncHighCncrnPartHzrdQty

- **Field API Name:** `E2AmtSbstncHighCncrnPartHzrdQty__c`
- **Data Type:** DOUBLE
- **Description:** The amount of substances of very high concern that leave facilities as part of products, by main hazard class.

### E2AmtSbstncHighCncrnPrdctHzrdQty

- **Field API Name:** `E2AmtSbstncHighCncrnPrdctHzrdQty__c`
- **Data Type:** DOUBLE
- **Description:** The amount of substances of very high concern that leave facilities as products, by main hazard class.

### E2AmtSbstncHighCncrnSrvcsHzrdQty

- **Field API Name:** `E2AmtSbstncHighCncrnSrvcsHzrdQty__c`
- **Data Type:** DOUBLE
- **Description:** The amount of substances of very high concern that leave facilities as services, by main hazard class.

### E2AntcpFinclEffMaterialRisksAmt

- **Field API Name:** `E2AntcpFinclEffMaterialRisksAmt__c`
- **Data Type:** DOUBLE
- **Description:** The anticipated financial effects of material risks and opportunities that arise from pollution-related impacts.

### E2CptlExpIncidentsDepositsAmt

- **Field API Name:** `E2CptlExpIncidentsDepositsAmt__c`
- **Data Type:** DOUBLE
- **Description:** The capital expenditure (CapEx) incurred in connection with major pollution incidents and deposits.

### E2EmissionsAirPollutantQty

- **Field API Name:** `E2EmissionsAirPollutantQty__c`
- **Data Type:** DOUBLE
- **Description:** The emissions to air by pollutant, in metric tonnes of carbon dioxide equivalent (tCO2e).

### E2EmissionsSoilPollutantQty

- **Field API Name:** `E2EmissionsSoilPollutantQty__c`
- **Data Type:** DOUBLE
- **Description:** The emissions to soil by pollutant, in metric tonnes of carbon dioxide equivalent (tCO2e).

### E2EmissionsWaterPollutantQty

- **Field API Name:** `E2EmissionsWaterPollutantQty__c`
- **Data Type:** DOUBLE
- **Description:** The emissions to water by pollutant, in metric tonnes of carbon dioxide equivalent (tCO2e).

### E2OpExpIncidentsDepositsAmt

- **Field API Name:** `E2OpExpIncidentsDepositsAmt__c`
- **Data Type:** DOUBLE
- **Description:** The operating expenditure (OpEx) incurred in connection with major pollution incidents and deposits.

### E2PctEmssnPolutSoilWtrRiskPct

- **Field API Name:** `E2PctEmssnPolutSoilWtrRiskPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of total emissions of pollutants to soil that occur in areas at water risk.

### E2PctEmssnPolutSoilWtrStrssPct

- **Field API Name:** `E2PctEmssnPolutSoilWtrStrssPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of total emissions of pollutants to soil that occur in areas of high water stress.

### E2PctEmssnPolutWtrAreaWtrRiskPct

- **Field API Name:** `E2PctEmssnPolutWtrAreaWtrRiskPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of total emissions of pollutants to water that occur in areas at water risk.

### E2PctNetRevSrvcsSbstncCncrnPct

- **Field API Name:** `E2PctNetRevSrvcsSbstncCncrnPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of net revenue from products and services that contain substances of concern.

### E2PctNetRevSvcSbstncHighCncrnPct

- **Field API Name:** `E2PctNetRevSvcSbstncHighCncrnPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of net revenue from products and services that contain substances of very high concern.

### E2PctPolutWtrAreaWtrStrssPct

- **Field API Name:** `E2PctPolutWtrAreaWtrStrssPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of total emissions of pollutants to water that occur in areas of high water stress.

### E2PrvsnEnvPrtcRemediationCostAmt

- **Field API Name:** `E2PrvsnEnvPrtcRemediationCostAmt__c`
- **Data Type:** DOUBLE
- **Description:** The provisions for environmental protection and remediation costs related to pollution.

### E2TotSbstncHighCncrnPrdctHzrdQty

- **Field API Name:** `E2TotSbstncHighCncrnPrdctHzrdQty__c`
- **Data Type:** DOUBLE
- **Description:** The total amount of substances of very high concern that leave facilities as emissions, as products, or as part of products or services, by main hazard class.

### E2TotSbtncHighCncrnGenHzrdClsQty

- **Field API Name:** `E2TotSbtncHighCncrnGenHzrdClsQty__c`
- **Data Type:** DOUBLE
- **Description:** The total amount of substances of very high concern that are generated or used during production, or that are procured, by main hazard class.

### E3AntcpFinclEffMtrlRiskOppWtrQty

- **Field API Name:** `E3AntcpFinclEffMtrlRiskOppWtrQty__c`
- **Data Type:** DOUBLE
- **Description:** The anticipated financial effects of material risks and opportunities that arise from water and marine resources-related impacts.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the pollution impact, risk, and opportunity summary record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_DisclsReportingPeriodId

- **Field API Name:** `KQ_DisclsReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DisclsReportingPeriodId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SubsidiaryAccountId

- **Field API Name:** `KQ_SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubsidiaryAccountId

### PltnImpactRiskOppSummaryName

- **Field API Name:** `PltnImpactRiskOppSummaryName__c`
- **Data Type:** TEXT
- **Description:** The name of the pollution impact, risk, and opportunity summary record.

### SubsidiaryAccountId

- **Field API Name:** `SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** The account identified as the subsidiary company.
