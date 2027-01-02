---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5917d195562f1ab1269c2736ab1b2635ee04f64fcc5cd0abddd036690154fa1
title: Risk Evaluation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-riskevaluationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-riskevaluationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2bd0fb2a42da5dd889e7b26ec278236173047c8bbebfbbfee2ec5e64c6acbf8
products:
  - Data 360
---
# Risk Evaluation DMO

The Risk Evaluation is now the primary record where the quantitative or qualitative analysis of a risk at a specific point in time is performed and stored. A Risk record represents the ongoing, strategic concern (e.g., "Data Loss from Stolen Laptops"), while each child Risk Evaluation record represents a formal, periodic assessment of that concern (e.g., "Q3 2025 Evaluation of Laptop Data Loss Risk"). Controls must be mapped to a specific Risk Evaluation for calculating the Residual Score.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RiskEvaluation_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **Risk** has a FOREIGNKEY relationship with the [Risk DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-riskdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DueDateTime](#duedatetime)
- [EvaluationName](#evaluationname)
- [Id](#id)
- [Impact](#impact)
- [InherentRiskScore](#inherentriskscore)
- [InternalOrganizationId](#internalorganizationid)
- [IsCurrentState](#iscurrentstate)
- [KQ_Id](#kq_id)
- [KQ_Risk](#kq_risk)
- [Likelihood](#likelihood)
- [ResidualRiskScore](#residualriskscore)
- [Risk](#risk)
- [Status](#status)
- [SubjectTxt](#subjecttxt)
- [TreatmentType](#treatmenttype)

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
- **Description:** Description of the Risk Evaluation

### DueDateTime

- **Field API Name:** `DueDateTime__c`
- **Data Type:** DATETIME
- **Description:** The target completion date for the assessment.

### EvaluationName

- **Field API Name:** `EvaluationName__c`
- **Data Type:** TEXT
- **Description:** Name of the Risk Evaluation.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### Impact

- **Field API Name:** `Impact__c`
- **Data Type:** TEXT
- **Description:** The potential effect on the business if the risk materializes. This is a factor used for scoring.

### InherentRiskScore

- **Field API Name:** `InherentRiskScore__c`
- **Data Type:** DOUBLE
- **Description:** The calculated score for the inherent risk.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsCurrentState

- **Field API Name:** `IsCurrentState__c`
- **Data Type:** BOOLEAN
- **Description:** Validation that only one record can be marked Is current.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_Risk

- **Field API Name:** `KQ_Risk__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Risk

### Likelihood

- **Field API Name:** `Likelihood__c`
- **Data Type:** TEXT
- **Description:** The probability of the risk occurring. This is a factor used for scoring.

### ResidualRiskScore

- **Field API Name:** `ResidualRiskScore__c`
- **Data Type:** DOUBLE
- **Description:** The calculated score for the residual risk.

### Risk

- **Field API Name:** `Risk__c`
- **Data Type:** TEXT
- **Description:** The master risk record to which this assessment belongs.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The current state of the assessment (e.g., Draft, In Progress, Completed, Canceled).

### SubjectTxt

- **Field API Name:** `SubjectTxt__c`
- **Data Type:** TEXT
- **Description:** Subject of the Risk Evaluation

### TreatmentType

- **Field API Name:** `TreatmentType__c`
- **Data Type:** TEXT
- **Description:** The strategic decision on how to handle the risk (e.g., Accept, Mitigate, Transfer, Avoid).
