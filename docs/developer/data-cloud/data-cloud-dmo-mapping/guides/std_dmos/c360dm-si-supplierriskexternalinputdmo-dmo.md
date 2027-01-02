---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef6ab960507aff036665fcfeb8eb65adde88c36335418b0970200af3c60e030b
title: Supplier Risk External Input DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-supplierriskexternalinputdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-supplierriskexternalinputdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfe3d2b78d45bf8230a83a410b24e62b7c642a171fda1bc7d751535d72890a01
products:
  - Data 360
---
# Supplier Risk External Input DMO

Data feed input containing risk scores and assessments for suppliers

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SupplierRiskExternalInput_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SupplierId** has a FOREIGNKEY relationship with the [Supplier DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-supplierdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ComplianceNormalizedScoreNbr](#compliancenormalizedscorenbr)
- [ComplianceRawScoreTxt](#compliancerawscoretxt)
- [CyberNormalizedScoreNbr](#cybernormalizedscorenbr)
- [CyberRawScoreTxt](#cyberrawscoretxt)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DistributionNormalizedScoreNbr](#distributionnormalizedscorenbr)
- [DistributionRawScoreTxt](#distributionrawscoretxt)
- [EconomicNormalizedScoreNbr](#economicnormalizedscorenbr)
- [EconomicRawScoreTxt](#economicrawscoretxt)
- [EnvironmentalNormScoreNbr](#environmentalnormscorenbr)
- [EnvironmentalRawScoreTxt](#environmentalrawscoretxt)
- [ExternalRecordIdentifier](#externalrecordidentifier)
- [FinancialNormalizedScoreNbr](#financialnormalizedscorenbr)
- [FinancialRawScoreTxt](#financialrawscoretxt)
- [FociNormalizedScoreNbr](#focinormalizedscorenbr)
- [FociRawScoreTxt](#focirawscoretxt)
- [HumanCapitalNormalizedScoreNbr](#humancapitalnormalizedscorenbr)
- [HumanCapitalRawScoreTxt](#humancapitalrawscoretxt)
- [Id](#id)
- [InfrastructureNormScoreNbr](#infrastructurenormscorenbr)
- [InfrastructureRawScoreTxt](#infrastructurerawscoretxt)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_SupplierId](#kq_supplierid)
- [ManufacturingNormScoreNbr](#manufacturingnormscorenbr)
- [ManufacturingRawScoreTxt](#manufacturingrawscoretxt)
- [QualityNormalizedScoreNbr](#qualitynormalizedscorenbr)
- [QualityRawScoreTxt](#qualityrawscoretxt)
- [RegulatoryNormalizedScoreNbr](#regulatorynormalizedscorenbr)
- [RegulatoryRawScoreTxt](#regulatoryrawscoretxt)
- [ScoreSourceDateTime](#scoresourcedatetime)
- [SourceName](#sourcename)
- [SupplierId](#supplierid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ComplianceNormalizedScoreNbr

- **Field API Name:** `ComplianceNormalizedScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** The normalized composite score for the supplier's compliance, sanctions, and regulatory posture risk.

### ComplianceRawScoreTxt

- **Field API Name:** `ComplianceRawScoreTxt__c`
- **Data Type:** TEXT
- **Description:** The raw compliance score as provided by the external vendor before normalization.

### CyberNormalizedScoreNbr

- **Field API Name:** `CyberNormalizedScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** The normalized composite score for the supplier's cybersecurity posture risk.

### CyberRawScoreTxt

- **Field API Name:** `CyberRawScoreTxt__c`
- **Data Type:** TEXT
- **Description:** The raw cybersecurity score as provided by the external vendor before normalization.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DistributionNormalizedScoreNbr

- **Field API Name:** `DistributionNormalizedScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** The normalized composite score for transportation and distribution risk.

### DistributionRawScoreTxt

- **Field API Name:** `DistributionRawScoreTxt__c`
- **Data Type:** TEXT
- **Description:** The raw transportation and distribution score as provided by the external vendor before normalization.

### EconomicNormalizedScoreNbr

- **Field API Name:** `EconomicNormalizedScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** The normalized composite score for macroeconomic risk in the supplier's operating jurisdictions.

### EconomicRawScoreTxt

- **Field API Name:** `EconomicRawScoreTxt__c`
- **Data Type:** TEXT
- **Description:** The raw economic score as provided by the external vendor before normalization.

### EnvironmentalNormScoreNbr

- **Field API Name:** `EnvironmentalNormScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** The normalized composite score for the supplier's environmental practices risk. The scroe values ranged from 0-100, and lower numbers indicate a good score.

### EnvironmentalRawScoreTxt

- **Field API Name:** `EnvironmentalRawScoreTxt__c`
- **Data Type:** TEXT
- **Description:** The raw environmental score as provided by the external vendor before normalization.

### ExternalRecordIdentifier

- **Field API Name:** `ExternalRecordIdentifier__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for this record in the external data vendor's system.

### FinancialNormalizedScoreNbr

- **Field API Name:** `FinancialNormalizedScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** The normalized composite score for the supplier's financial health risk.

### FinancialRawScoreTxt

- **Field API Name:** `FinancialRawScoreTxt__c`
- **Data Type:** TEXT
- **Description:** The raw financial health score as provided by the external vendor before normalization.

### FociNormalizedScoreNbr

- **Field API Name:** `FociNormalizedScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** The normalized composite score for Foreign Ownership, Control, or Influence risk. The score values range from 0-100, and lower numbers indicate a good score.

### FociRawScoreTxt

- **Field API Name:** `FociRawScoreTxt__c`
- **Data Type:** TEXT
- **Description:** The raw Foreign Ownership, Control, or Influence score as provided by the external vendor before normalization.

### HumanCapitalNormalizedScoreNbr

- **Field API Name:** `HumanCapitalNormalizedScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** The normalized composite score for human capital and workforce risk.

### HumanCapitalRawScoreTxt

- **Field API Name:** `HumanCapitalRawScoreTxt__c`
- **Data Type:** TEXT
- **Description:** The raw human capital score as provided by the external vendor before normalization.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for the Supplier Risk External Input record.

### InfrastructureNormScoreNbr

- **Field API Name:** `InfrastructureNormScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** The normalized composite score for infrastructure quality and reliability risk in the supplier's operating jurisdictions.

### InfrastructureRawScoreTxt

- **Field API Name:** `InfrastructureRawScoreTxt__c`
- **Data Type:** TEXT
- **Description:** The raw infrastructure score as provided by the external vendor before normalization.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SupplierId

- **Field API Name:** `KQ_SupplierId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SupplierId

### ManufacturingNormScoreNbr

- **Field API Name:** `ManufacturingNormScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** The normalized composite score for manufacturing capability and supply-chain disruption risk.

### ManufacturingRawScoreTxt

- **Field API Name:** `ManufacturingRawScoreTxt__c`
- **Data Type:** TEXT
- **Description:** The raw manufacturing score as provided by the external vendor before normalization.

### QualityNormalizedScoreNbr

- **Field API Name:** `QualityNormalizedScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** The normalized composite score for product quality and design risk.

### QualityRawScoreTxt

- **Field API Name:** `QualityRawScoreTxt__c`
- **Data Type:** TEXT
- **Description:** The raw quality score as provided by the external vendor before normalization.

### RegulatoryNormalizedScoreNbr

- **Field API Name:** `RegulatoryNormalizedScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** The normalized composite score for political instability and regulatory environment risk in the supplier's operating jurisdictions.

### RegulatoryRawScoreTxt

- **Field API Name:** `RegulatoryRawScoreTxt__c`
- **Data Type:** TEXT
- **Description:** The raw regulatory score as provided by the external vendor before normalization.

### ScoreSourceDateTime

- **Field API Name:** `ScoreSourceDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the external vendor calculated the scores in this record.

### SourceName

- **Field API Name:** `SourceName__c`
- **Data Type:** TEXT
- **Description:** The name of the external data vendor that provided this record.

### SupplierId

- **Field API Name:** `SupplierId__c`
- **Data Type:** TEXT
- **Description:** The supplier associated with this external risk record.
