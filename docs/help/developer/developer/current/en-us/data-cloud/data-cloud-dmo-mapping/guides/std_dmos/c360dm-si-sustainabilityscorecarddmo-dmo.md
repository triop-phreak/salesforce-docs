---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a01c761d575e2a8e487358125b617ef36ee5778bcc45a084e77c99ce845e8835
title: Sustainability Scorecard DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-sustainabilityscorecarddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-sustainabilityscorecarddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 774881b739ce6da1794f9bfc1158c07c7a4021d67753e7502bf38eb78c05e8e6
products:
  - Data 360
---
# Sustainability Scorecard DMO

## Object Properties

**Object API Name:** `ssot__SustainabilityScorecard__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SupplierId** has a FOREIGNKEY relationship with the [Supplier DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-supplierdmo-dmo.md) `Id` field.
- **SupplierContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.


## Fields

- [AllocatedWaterCnsmpInM3Qty](#allocatedwatercnsmpinm3qty)
- [AllocatedWaterDchgInM3Qty](#allocatedwaterdchginm3qty)
- [AllocatedWaterWdrwInM3Qty](#allocatedwaterwdrwinm3qty)
- [AllocationStatus](#allocationstatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompanyAnnualExpenditureEmssnAmt](#companyannualexpenditureemssnamt)
- [CompanyAnnualExpenditureQty](#companyannualexpenditureqty)
- [CompanyEmissionsAllocationPct](#companyemissionsallocationpct)
- [ConsumptionUnit](#consumptionunit)
- [CurrSupplierScorecardIdxTxt](#currsupplierscorecardidxtxt)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DischargeUnit](#dischargeunit)
- [EmissionAllocationType](#emissionallocationtype)
- [EndDate](#enddate)
- [FinalScorecardEmissionsQty](#finalscorecardemissionsqty)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsCurrentSupplierScorecardInd](#iscurrentsupplierscorecardind)
- [KQ_Id](#kq_id)
- [KQ_SupplierContactId](#kq_suppliercontactid)
- [KQ_SupplierId](#kq_supplierid)
- [Name](#name)
- [OrgWaterAllocPct](#orgwaterallocpct)
- [PercentageBasedEmissionsPct](#percentagebasedemissionspct)
- [ReportingDueDate](#reportingduedate)
- [ScienceBasedTargetStatusCd](#sciencebasedtargetstatuscd)
- [Scope1EmissionsQty](#scope1emissionsqty)
- [Scope2LocationBasedEmissionsQty](#scope2locationbasedemissionsqty)
- [Scope2MarkedBasedEmissionsQty](#scope2markedbasedemissionsqty)
- [Scope3EmissionsAmt](#scope3emissionsamt)
- [Scope3EmssnCalculationMeasureCd](#scope3emssncalculationmeasurecd)
- [ScopestoIncludeinCalcCd](#scopestoincludeincalccd)
- [StartDate](#startdate)
- [StatusCd](#statuscd)
- [SupplierAnnlRevenuePct](#supplierannlrevenuepct)
- [SupplierAnnualRevenueAmt](#supplierannualrevenueamt)
- [SupplierAnnualRevenueEmssnAmt](#supplierannualrevenueemssnamt)
- [SupplierClassificationCd](#supplierclassificationcd)
- [SupplierContactId](#suppliercontactid)
- [SupplierEmssnRdctnCmtType](#supplieremssnrdctncmttype)
- [SupplierId](#supplierid)
- [SupplierProvidedEmissionsQty](#supplierprovidedemissionsqty)
- [SupplierReportingScopeCd](#supplierreportingscopecd)
- [SupplierTierCd](#suppliertiercd)
- [SupplierWaterActvtyType](#supplierwateractvtytype)
- [WaterCalculationMethodCd](#watercalculationmethodcd)
- [WaterConsumptionValueQty](#waterconsumptionvalueqty)
- [WaterDischargeValueQty](#waterdischargevalueqty)
- [WaterWithdrawalValueQty](#waterwithdrawalvalueqty)
- [WithdrawalUnit](#withdrawalunit)

### AllocatedWaterCnsmpInM3Qty

- **Field API Name:** `AllocatedWaterCnsmpInM3Qty__c`
- **Data Type:** DOUBLE
- **Description:** The allocated water consumption based on the water calculation method.

### AllocatedWaterDchgInM3Qty

- **Field API Name:** `AllocatedWaterDchgInM3Qty__c`
- **Data Type:** DOUBLE
- **Description:** The allocated water discharged based on the water calculation method.

### AllocatedWaterWdrwInM3Qty

- **Field API Name:** `AllocatedWaterWdrwInM3Qty__c`
- **Data Type:** DOUBLE
- **Description:** The allocated water withdrawn based on the water calculation method.

### AllocationStatus

- **Field API Name:** `AllocationStatus__c`
- **Data Type:** TEXT
- **Description:** The allocation status of procurement items for the sustainability scorecard record. The default value is 'NOT_ALLOCATED'.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompanyAnnualExpenditureEmssnAmt

- **Field API Name:** `CompanyAnnualExpenditureEmssnAmt__c`
- **Data Type:** DOUBLE
- **Description:** The annual spend-based scope 3 emissions of the company. This value is equal to the Final Scorecard Emissions when the scope 3 emissions calculation measure is spend based.

### CompanyAnnualExpenditureQty

- **Field API Name:** `CompanyAnnualExpenditureQty__c`
- **Data Type:** DOUBLE
- **Description:** The amount spent by the company on the supplier.

### CompanyEmissionsAllocationPct

- **Field API Name:** `CompanyEmissionsAllocationPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of emissions allocated by the supplier to the company.

### ConsumptionUnit

- **Field API Name:** `ConsumptionUnit__c`
- **Data Type:** TEXT
- **Description:** Specifies the unit of measure for the water consumed by the supplier.

### CurrSupplierScorecardIdxTxt

- **Field API Name:** `CurrSupplierScorecardIdxTxt__c`
- **Data Type:** TEXT
- **Description:** The system-generated index used to enforce that only one sustainability scorecard can be marked as the current scorecard for a given supplier.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** The description of the sustainability scorecard.

### DischargeUnit

- **Field API Name:** `DischargeUnit__c`
- **Data Type:** TEXT
- **Description:** Specifies the unit of measure for the water discharged by the supplier.

### EmissionAllocationType

- **Field API Name:** `EmissionAllocationType__c`
- **Data Type:** TEXT
- **Description:** The type of emissions data being provided by the supplier.

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date until when the waste-usage data is sent for reporting.

### FinalScorecardEmissionsQty

- **Field API Name:** `FinalScorecardEmissionsQty__c`
- **Data Type:** DOUBLE
- **Description:** The final scope 3 emissions value that's displayed based on the selected calculation measure.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SustainabilityScorecard record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsCurrentSupplierScorecardInd

- **Field API Name:** `IsCurrentSupplierScorecardInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates if this record is the current third party scorecard. The default value is 'false'.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SupplierContactId

- **Field API Name:** `KQ_SupplierContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SupplierContactId

### KQ_SupplierId

- **Field API Name:** `KQ_SupplierId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SupplierId

### Name

- **Field API Name:** `Name__c`
- **Data Type:** TEXT
- **Description:** The name of the sustainability scorecard.

### OrgWaterAllocPct

- **Field API Name:** `OrgWaterAllocPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of water activity allocated by the supplier to the organization.

### PercentageBasedEmissionsPct

- **Field API Name:** `PercentageBasedEmissionsPct__c`
- **Data Type:** DOUBLE
- **Description:** The annual scope 3 emissions of the company when the calculation measure is Emissions Percentage.

### ReportingDueDate

- **Field API Name:** `ReportingDueDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the sustainability scorecard is due to be sent to a reporting body.

### ScienceBasedTargetStatusCd

- **Field API Name:** `ScienceBasedTargetStatusCd__c`
- **Data Type:** TEXT
- **Description:** The status of the science-based target of the supplier.

### Scope1EmissionsQty

- **Field API Name:** `Scope1EmissionsQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 1 emissions value that's provided by the supplier.

### Scope2LocationBasedEmissionsQty

- **Field API Name:** `Scope2LocationBasedEmissionsQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 2 emissions value that's provided by the supplier and calculated based on the location-based data of grid emissions.

### Scope2MarkedBasedEmissionsQty

- **Field API Name:** `Scope2MarkedBasedEmissionsQty__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the scope2 marked based emissions qty. Do not include currency symbols or commas.

### Scope3EmissionsAmt

- **Field API Name:** `Scope3EmissionsAmt__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 emissions value that's provided by the supplier based on the selected scope 3 emissions calculation measure.

### Scope3EmssnCalculationMeasureCd

- **Field API Name:** `Scope3EmssnCalculationMeasureCd__c`
- **Data Type:** TEXT
- **Description:** The measure that's used to calculate scope 3 emissions. The default value is 'Spend_Based'.

### ScopestoIncludeinCalcCd

- **Field API Name:** `ScopestoIncludeinCalcCd__c`
- **Data Type:** TEXT
- **Description:** The emissions scopes to include in the final scorecard calculations. The default value is 'SCOPE1_SCOPE2_MARKET_BASED'.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from when the waste-usage data is sent for reporting.

### StatusCd

- **Field API Name:** `StatusCd__c`
- **Data Type:** TEXT
- **Description:** Specifies the status of the sustainability task group.

### SupplierAnnlRevenuePct

- **Field API Name:** `SupplierAnnlRevenuePct__c`
- **Data Type:** DOUBLE
- **Description:** The supplier's annual revenue percentage that's used in revenue-based water calculation.

### SupplierAnnualRevenueAmt

- **Field API Name:** `SupplierAnnualRevenueAmt__c`
- **Data Type:** DOUBLE
- **Description:** The annual revenue of the supplier.

### SupplierAnnualRevenueEmssnAmt

- **Field API Name:** `SupplierAnnualRevenueEmssnAmt__c`
- **Data Type:** DOUBLE
- **Description:** The annual scope 3 emissions of the company when the calculation measure is Supplier Annual Revenue.

### SupplierClassificationCd

- **Field API Name:** `SupplierClassificationCd__c`
- **Data Type:** TEXT
- **Description:** The classification of the related supplier based on the expenditure, importance, size, purchasing agreements, and other criteria.

### SupplierContactId

- **Field API Name:** `SupplierContactId__c`
- **Data Type:** TEXT
- **Description:** The primary contact of the supplier who's responsible for providing the supplier's sustainability details. This is a relationship field.

### SupplierEmssnRdctnCmtType

- **Field API Name:** `SupplierEmssnRdctnCmtType__c`
- **Data Type:** TEXT
- **Description:** The type of climate commitment made by the supplier.

### SupplierId

- **Field API Name:** `SupplierId__c`
- **Data Type:** TEXT
- **Description:** The supplier that is associated with this sustainability scorecard record. This is a relationship field.

### SupplierProvidedEmissionsQty

- **Field API Name:** `SupplierProvidedEmissionsQty__c`
- **Data Type:** DOUBLE
- **Description:** The annual scope 3 emissions of the company when the calculation measure is Supplier-Provided Emission Values.

### SupplierReportingScopeCd

- **Field API Name:** `SupplierReportingScopeCd__c`
- **Data Type:** TEXT
- **Description:** The scope of sustainability reporting that can be done by the supplier.

### SupplierTierCd

- **Field API Name:** `SupplierTierCd__c`
- **Data Type:** TEXT
- **Description:** The relationship tier of the supplier. Tier 1 is for direct suppliers and tier 2 is for companies that supply tier 1 suppliers.

### SupplierWaterActvtyType

- **Field API Name:** `SupplierWaterActvtyType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of supplier-provided water activity.

### WaterCalculationMethodCd

- **Field API Name:** `WaterCalculationMethodCd__c`
- **Data Type:** TEXT
- **Description:** Specifies the method that's used to calculate an organization's water activity.

### WaterConsumptionValueQty

- **Field API Name:** `WaterConsumptionValueQty__c`
- **Data Type:** DOUBLE
- **Description:** The water consumed by the supplier.

### WaterDischargeValueQty

- **Field API Name:** `WaterDischargeValueQty__c`
- **Data Type:** DOUBLE
- **Description:** The water discharged by the supplier.

### WaterWithdrawalValueQty

- **Field API Name:** `WaterWithdrawalValueQty__c`
- **Data Type:** DOUBLE
- **Description:** The water withdrawn by the supplier.

### WithdrawalUnit

- **Field API Name:** `WithdrawalUnit__c`
- **Data Type:** TEXT
- **Description:** Specifies the unit of measure for the water withdrawn by the supplier.
