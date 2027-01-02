---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18c12d254ef1666b1431cdbc092e81383cd3b12c8ca3c4a63a3b5d9dec516cf4
title: Learner Financial Aid Standing DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-learnerfinancialaidstandingdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnerfinancialaidstandingdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b185f92ac1ccfb7c2f4aeee39d8619b63bf26da328086cd1d9d664af9050599
products:
  - Data 360
---
# Learner Financial Aid Standing DMO

The Learner Financial Aid Standing DMO represents a learner's academic standing.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `LearnerFinancialAidStanding_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **BenefitDisbursementPeriodId** has a FOREIGNKEY relationship with the [Benefit Disbursement Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitdisbursementperioddmo-dmo.md) `Id` field.


## Fields

- [AppealStatus](#appealstatus)
- [BenefitDisbursementPeriodId](#benefitdisbursementperiodid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EvaluationDate](#evaluationdate)
- [Gpa](#gpa)
- [Id](#id)
- [IndividualId](#individualid)
- [IneligibilityReason](#ineligibilityreason)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BenefitDisbursementPeriodId](#kq_benefitdisbursementperiodid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [LearnerFinancialAidStandingName](#learnerfinancialaidstandingname)
- [Pace](#pace)
- [ProgressStatus](#progressstatus)
- [SourceSystemIdentifier](#sourcesystemidentifier)

### AppealStatus

- **Field API Name:** `AppealStatus__c`
- **Data Type:** TEXT
- **Description:** The status of a learner's appeal to regain financial aid eligibility.

### BenefitDisbursementPeriodId

- **Field API Name:** `BenefitDisbursementPeriodId__c`
- **Data Type:** TEXT
- **Description:** The reference to the benefit disbursement period that's associated with the learner financial aid standing.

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

### EvaluationDate

- **Field API Name:** `EvaluationDate__c`
- **Data Type:** DATEONLY
- **Description:** The date that the learner financial aid standing was last evaluated.

### Gpa

- **Field API Name:** `Gpa__c`
- **Data Type:** DOUBLE
- **Description:** The learner's grade point average.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key.

### IndividualId

- **Field API Name:** `IndividualId__c`
- **Data Type:** TEXT
- **Description:** The reference to the individual learner that's associated with the learner financial aid standing.

### IneligibilityReason

- **Field API Name:** `IneligibilityReason__c`
- **Data Type:** TEXT
- **Description:** The reason that the learner didn't meet the threshold for satisfactory academic progress.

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

### LearnerFinancialAidStandingName

- **Field API Name:** `LearnerFinancialAidStandingName__c`
- **Data Type:** TEXT
- **Description:** The name of the learner financial aid standing.

### Pace

- **Field API Name:** `Pace__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of attempted coursework that the learner completed with a passing grade.

### ProgressStatus

- **Field API Name:** `ProgressStatus__c`
- **Data Type:** TEXT
- **Description:** The learner's satisfactory academic progress status. This status is used to determine continued eligibility for financial aid.

### SourceSystemIdentifier

- **Field API Name:** `SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** The code used to identify the origin of the learner financial aid standing.
