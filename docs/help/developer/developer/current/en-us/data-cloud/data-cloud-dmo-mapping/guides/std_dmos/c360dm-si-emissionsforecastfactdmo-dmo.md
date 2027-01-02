---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7824ff2ee2f36bfa74ca09cbbbae44e586e93c2459c7604fb89ee20fd2c07df
title: Emissions Forecast Fact DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-emissionsforecastfactdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emissionsforecastfactdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c88e1c028323690ef596f305f1bbb64e5352a80e6dcb6f01d1e8f0d9e1e01669
products:
  - Data 360
---
# Emissions Forecast Fact DMO

Represents information about the emissions from a child or partner account that are allocated to an account.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EmissionsForecastFact_std__dlm`  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PeriodId** has a FOREIGNKEY relationship with the [Business Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businessperioddmo-dmo.md) `Id` field.
- **EmissionsActivityId** has a FOREIGNKEY relationship with the [Emissions Activity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emissionsactivitydmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [ActualEmissionsIntensityNbr](#actualemissionsintensitynbr)
- [ActualEmissionsNbr](#actualemissionsnbr)
- [ActualEnergyConsumptionNbr](#actualenergyconsumptionnbr)
- [ActualLocationBasedEmissionsNbr](#actuallocationbasedemissionsnbr)
- [ActualMarketBasedEmissionsNbr](#actualmarketbasedemissionsnbr)
- [ActualRenewableEnergyCnsmpPctNbr](#actualrenewableenergycnsmppctnbr)
- [AdvAcctForecastSetPartnerId](#advacctforecastsetpartnerid)
- [CarbonCreditCostNbr](#carboncreditcostnbr)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmissionsActivityId](#emissionsactivityid)
- [EmissionsForecastFactName](#emissionsforecastfactname)
- [FinalForecastedEmissionsNbr](#finalforecastedemissionsnbr)
- [ForcstEmssnIntensityRdctnPct](#forcstemssnintensityrdctnpct)
- [ForcstRenewableEnergyCnsmpPct](#forcstrenewableenergycnsmppct)
- [ForecastedEmissionsIntensityNbr](#forecastedemissionsintensitynbr)
- [ForecastedEmissionsNbr](#forecastedemissionsnbr)
- [ForecastedEmissionsOverrideNbr](#forecastedemissionsoverridenbr)
- [ForecastedEnergyConsumptionNbr](#forecastedenergyconsumptionnbr)
- [ForecastedLocationBasedEmssnNbr](#forecastedlocationbasedemssnnbr)
- [ForecastedMarketBasedEmssnNbr](#forecastedmarketbasedemssnnbr)
- [Headcount](#headcount)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_EmissionsActivityId](#kq_emissionsactivityid)
- [KQ_Id](#kq_id)
- [KQ_PeriodId](#kq_periodid)
- [NetEmissionsForecastNbr](#netemissionsforecastnbr)
- [OtherApplnForecastedEmissionsNbr](#otherapplnforecastedemissionsnbr)
- [PeriodId](#periodid)
- [PlannedCarbonCreditsInvstAmt](#plannedcarboncreditsinvstamt)
- [PlannedCarbonCreditsNbr](#plannedcarboncreditsnbr)
- [PlnOperationalEmissionsRdctnNbr](#plnoperationalemissionsrdctnnbr)
- [PlnSupplierEmissionsRdctnNbr](#plnsupplieremissionsrdctnnbr)
- [ProcurementSpendAmt](#procurementspendamt)
- [RequiredCarbonCreditsInvstAmt](#requiredcarboncreditsinvstamt)
- [RequiredCarbonCreditsNbr](#requiredcarboncreditsnbr)
- [RevenueAmt](#revenueamt)
- [Status](#status)
- [TargetCompensatedEmissionsNbr](#targetcompensatedemissionsnbr)
- [TargetEmissionsNbr](#targetemissionsnbr)
- [TargetRenewableEnergyPctNbr](#targetrenewableenergypctnbr)
- [TotalFloorAreaSize](#totalfloorareasize)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Account record.

### ActualEmissionsIntensityNbr

- **Field API Name:** `ActualEmissionsIntensityNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the actual emissions intensity nbr. Do not include currency symbols or commas.

### ActualEmissionsNbr

- **Field API Name:** `ActualEmissionsNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the actual emissions nbr. Do not include currency symbols or commas.

### ActualEnergyConsumptionNbr

- **Field API Name:** `ActualEnergyConsumptionNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the actual energy consumption nbr. Do not include currency symbols or commas.

### ActualLocationBasedEmissionsNbr

- **Field API Name:** `ActualLocationBasedEmissionsNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the actual location based emissions nbr. Do not include currency symbols or commas.

### ActualMarketBasedEmissionsNbr

- **Field API Name:** `ActualMarketBasedEmissionsNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the actual market based emissions nbr. Do not include currency symbols or commas.

### ActualRenewableEnergyCnsmpPctNbr

- **Field API Name:** `ActualRenewableEnergyCnsmpPctNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the actual renewable energy cnsmp pct nbr. Do not include currency symbols or commas.

### AdvAcctForecastSetPartnerId

- **Field API Name:** `AdvAcctForecastSetPartnerId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CarbonCreditCostNbr

- **Field API Name:** `CarbonCreditCostNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the carbon credit cost nbr. Do not include currency symbols or commas.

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

### EmissionsActivityId

- **Field API Name:** `EmissionsActivityId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EmissionsForecastFactName

- **Field API Name:** `EmissionsForecastFactName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the emissions forecast fact name.

### FinalForecastedEmissionsNbr

- **Field API Name:** `FinalForecastedEmissionsNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the final forecasted emissions nbr. Do not include currency symbols or commas.

### ForcstEmssnIntensityRdctnPct

- **Field API Name:** `ForcstEmssnIntensityRdctnPct__c`
- **Data Type:** PERCENT
- **Description:** Plain number percentage value representing the forcst emssn intensity rdctn pct.

### ForcstRenewableEnergyCnsmpPct

- **Field API Name:** `ForcstRenewableEnergyCnsmpPct__c`
- **Data Type:** PERCENT
- **Description:** Plain number percentage value representing the forcst renewable energy cnsmp pct.

### ForecastedEmissionsIntensityNbr

- **Field API Name:** `ForecastedEmissionsIntensityNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the forecasted emissions intensity nbr. Do not include currency symbols or commas.

### ForecastedEmissionsNbr

- **Field API Name:** `ForecastedEmissionsNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the forecasted emissions nbr. Do not include currency symbols or commas.

### ForecastedEmissionsOverrideNbr

- **Field API Name:** `ForecastedEmissionsOverrideNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the forecasted emissions override nbr. Do not include currency symbols or commas.

### ForecastedEnergyConsumptionNbr

- **Field API Name:** `ForecastedEnergyConsumptionNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the forecasted energy consumption nbr. Do not include currency symbols or commas.

### ForecastedLocationBasedEmssnNbr

- **Field API Name:** `ForecastedLocationBasedEmssnNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the forecasted location based emssn nbr. Do not include currency symbols or commas.

### ForecastedMarketBasedEmssnNbr

- **Field API Name:** `ForecastedMarketBasedEmssnNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the forecasted market based emssn nbr. Do not include currency symbols or commas.

### Headcount

- **Field API Name:** `Headcount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the headcount. Do not include currency symbols or commas.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_EmissionsActivityId

- **Field API Name:** `KQ_EmissionsActivityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EmissionsActivityId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PeriodId

- **Field API Name:** `KQ_PeriodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PeriodId

### NetEmissionsForecastNbr

- **Field API Name:** `NetEmissionsForecastNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the net emissions forecast nbr. Do not include currency symbols or commas.

### OtherApplnForecastedEmissionsNbr

- **Field API Name:** `OtherApplnForecastedEmissionsNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the other appln forecasted emissions nbr. Do not include currency symbols or commas.

### PeriodId

- **Field API Name:** `PeriodId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PlannedCarbonCreditsInvstAmt

- **Field API Name:** `PlannedCarbonCreditsInvstAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the planned carbon credits invst amt. Do not include currency symbols or commas.

### PlannedCarbonCreditsNbr

- **Field API Name:** `PlannedCarbonCreditsNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the planned carbon credits nbr. Do not include currency symbols or commas.

### PlnOperationalEmissionsRdctnNbr

- **Field API Name:** `PlnOperationalEmissionsRdctnNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the pln operational emissions rdctn nbr. Do not include currency symbols or commas.

### PlnSupplierEmissionsRdctnNbr

- **Field API Name:** `PlnSupplierEmissionsRdctnNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the pln supplier emissions rdctn nbr. Do not include currency symbols or commas.

### ProcurementSpendAmt

- **Field API Name:** `ProcurementSpendAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the procurement spend amt. Do not include currency symbols or commas.

### RequiredCarbonCreditsInvstAmt

- **Field API Name:** `RequiredCarbonCreditsInvstAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the required carbon credits invst amt. Do not include currency symbols or commas.

### RequiredCarbonCreditsNbr

- **Field API Name:** `RequiredCarbonCreditsNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the required carbon credits nbr. Do not include currency symbols or commas.

### RevenueAmt

- **Field API Name:** `RevenueAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the revenue amt. Do not include currency symbols or commas.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of this record.

### TargetCompensatedEmissionsNbr

- **Field API Name:** `TargetCompensatedEmissionsNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the target compensated emissions nbr. Do not include currency symbols or commas.

### TargetEmissionsNbr

- **Field API Name:** `TargetEmissionsNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the target emissions nbr. Do not include currency symbols or commas.

### TargetRenewableEnergyPctNbr

- **Field API Name:** `TargetRenewableEnergyPctNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the target renewable energy pct nbr. Do not include currency symbols or commas.

### TotalFloorAreaSize

- **Field API Name:** `TotalFloorAreaSize__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total floor area size. Do not include currency symbols or commas.
