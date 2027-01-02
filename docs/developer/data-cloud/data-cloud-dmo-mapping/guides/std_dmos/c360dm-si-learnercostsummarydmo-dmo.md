---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e95c6d8a474fce57b902b6819bd8665d90ebed96435b85a28f502736af308ca
title: Learner Cost Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-learnercostsummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnercostsummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f64b17f8f6c3e2b39bac33382bec8f8d6cf398c0fff9ef3c6588f557ca121161
products:
  - Data 360
---
# Learner Cost Summary DMO

The Learner Cost Summary DMO represents the total estimated costs for a given learner and benefit disbursement period.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `LearnerCostSummary_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **BenefitDisbursementPeriodId** has a FOREIGNKEY relationship with the [Benefit Disbursement Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitdisbursementperioddmo-dmo.md) `Id` field.


## Fields

- [BenefitDisbursementPeriodId](#benefitdisbursementperiodid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BenefitDisbursementPeriodId](#kq_benefitdisbursementperiodid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [LearnerCostSummaryName](#learnercostsummaryname)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [TotalEstimatedCostAmount](#totalestimatedcostamount)

### BenefitDisbursementPeriodId

- **Field API Name:** `BenefitDisbursementPeriodId__c`
- **Data Type:** TEXT
- **Description:** The reference to the benefit payment period that's associated with the leaner cost summary.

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
- **Description:** Primary key.

### IndividualId

- **Field API Name:** `IndividualId__c`
- **Data Type:** TEXT
- **Description:** The reference to the individual learner that's associated with the learner cost summary.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BenefitDisbursementPeriodId

- **Field API Name:** `KQ_BenefitDisbursementPeriodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitDisbursementPeriodId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### LearnerCostSummaryName

- **Field API Name:** `LearnerCostSummaryName__c`
- **Data Type:** TEXT
- **Description:** The name of the learner cost summary.

### SourceSystemIdentifier

- **Field API Name:** `SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** The code used to identify the origin of the learner cost summary.

### TotalEstimatedCostAmount

- **Field API Name:** `TotalEstimatedCostAmount__c`
- **Data Type:** CURRENCY
- **Description:** The total estimated amount of the learner cost summary.
