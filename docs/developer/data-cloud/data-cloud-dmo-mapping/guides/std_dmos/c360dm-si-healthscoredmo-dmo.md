---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f4dacdcadbf70821974d7ae910b0dd76cb07886b1a84e82d9439537fab0d29e
title: Health Score DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-healthscoredmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthscoredmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c5f269e5d8bd1f96fb3ecda7ede4b374bb45cb1c9254ea2132c40bc6b91cb2b
products:
  - Data 360
---
# Health Score DMO

## Object Properties

**Object API Name:** `ssot__HealthScore__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **HealthRiskEvaluationId** has a FOREIGNKEY relationship with the [Health Risk Evaluation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthriskevaluationdmo-dmo.md) `Id` field.
- **RiskCodeSetValueId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **RiskCodeSetBundleValueId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **RiskOutcomeCodeSetId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **RiskOutcomeCodeSetBundleId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **RiskRangeUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **SubjectId** has a FOREIGNKEY relationship with the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.md) `Id` field.
- **SubjectId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **SubjectId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **ScoreCategoryId** has a FOREIGNKEY relationship with the [Health Score Category DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthscorecategorydmo-dmo.md) `Id` field.
- **SubjectId** has a FOREIGNKEY relationship with the [Care Program Enrollee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramenrolleedmo-dmo.md) `Id` field.
- **SubjectId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `PrimaryAccountId` field.


## Fields

- [AdditionalInformationText](#additionalinformationtext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CurrentScoreDate](#currentscoredate)
- [CurrentScoreValueNumber](#currentscorevaluenumber)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [HealthRiskEvaluationId](#healthriskevaluationid)
- [HistoricalScoreInformationText](#historicalscoreinformationtext)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_HealthRiskEvaluationId](#kq_healthriskevaluationid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_RiskCodeSetBundleValueId](#kq_riskcodesetbundlevalueid)
- [KQ_RiskCodeSetValueId](#kq_riskcodesetvalueid)
- [KQ_RiskOutcomeCodeSetBundleId](#kq_riskoutcomecodesetbundleid)
- [KQ_RiskOutcomeCodeSetId](#kq_riskoutcomecodesetid)
- [KQ_RiskRangeUomId](#kq_riskrangeuomid)
- [KQ_ScoreCategoryId](#kq_scorecategoryid)
- [KQ_SubjectId](#kq_subjectid)
- [MaximumRiskProbabilityValueNbr](#maximumriskprobabilityvaluenbr)
- [MinimumRiskProbabilityValueNbr](#minimumriskprobabilityvaluenbr)
- [Name](#name)
- [PreviousScoreDate](#previousscoredate)
- [PreviousScoreNumber](#previousscorenumber)
- [RiskCodeSetBundleValueId](#riskcodesetbundlevalueid)
- [RiskCodeSetValueId](#riskcodesetvalueid)
- [RiskEndDateTime](#riskenddatetime)
- [RiskNumericValueNbr](#risknumericvaluenbr)
- [RiskOutcomeCodeSetBundleId](#riskoutcomecodesetbundleid)
- [RiskOutcomeCodeSetId](#riskoutcomecodesetid)
- [RiskRangeMaximumValueNbr](#riskrangemaximumvaluenbr)
- [RiskRangeMinimumValueNbr](#riskrangeminimumvaluenbr)
- [RiskRangeUomId](#riskrangeuomid)
- [RiskStartDateTime](#riskstartdatetime)
- [RiskValueType](#riskvaluetype)
- [ScoreAndDate](#scoreanddate)
- [ScoreCategoryId](#scorecategoryid)
- [ScoreChangePercent](#scorechangepercent)
- [SubjectId](#subjectid)
- [SubjectObject](#subjectobject)

### AdditionalInformationText

- **Field API Name:** `AdditionalInformationText__c`
- **Data Type:** TEXT
- **Description:** The additional information that explains the rationale for the risk prediction.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CurrentScoreDate

- **Field API Name:** `ssot__CurrentScoreDate__c`
- **Data Type:** DATETIME
- **Description:** Timestamp for latest score calculation.

### CurrentScoreValueNumber

- **Field API Name:** `ssot__CurrentScoreValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric score value. Represents latest score for the category for the patient.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HealthRiskEvaluationId

- **Field API Name:** `HealthRiskEvaluationId__c`
- **Data Type:** TEXT
- **Description:** The health risk evaluation associated with the risk evaluation outcome.

### HistoricalScoreInformationText

- **Field API Name:** `ssot__HistoricalScoreInformationText__c`
- **Data Type:** TEXT
- **Description:** Stores last 12 versions of the score for this category and patient, including the current one.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this HealthScore record. Maximum size is 36 characters.

### IndividualId

- **Field API Name:** `IndividualId__c`
- **Data Type:** TEXT
- **Description:** The individual associated with the health score.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_HealthRiskEvaluationId

- **Field API Name:** `KQ_HealthRiskEvaluationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthRiskEvaluationId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_RiskCodeSetBundleValueId

- **Field API Name:** `KQ_RiskCodeSetBundleValueId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RiskCodeSetBundleValueId

### KQ_RiskCodeSetValueId

- **Field API Name:** `KQ_RiskCodeSetValueId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RiskCodeSetValueId

### KQ_RiskOutcomeCodeSetBundleId

- **Field API Name:** `KQ_RiskOutcomeCodeSetBundleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RiskOutcomeCodeSetBundleId

### KQ_RiskOutcomeCodeSetId

- **Field API Name:** `KQ_RiskOutcomeCodeSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RiskOutcomeCodeSetId

### KQ_RiskRangeUomId

- **Field API Name:** `KQ_RiskRangeUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RiskRangeUomId

### KQ_ScoreCategoryId

- **Field API Name:** `KQ_ScoreCategoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ScoreCategoryId

### KQ_SubjectId

- **Field API Name:** `KQ_SubjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubjectId

### MaximumRiskProbabilityValueNbr

- **Field API Name:** `MaximumRiskProbabilityValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** The maximum probability of the evaluation outcome.

### MinimumRiskProbabilityValueNbr

- **Field API Name:** `MinimumRiskProbabilityValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** The minimum probability of the evaluation outcome.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the health score record.

### PreviousScoreDate

- **Field API Name:** `ssot__PreviousScoreDate__c`
- **Data Type:** DATETIME
- **Description:** Timestamp for last score calculation.

### PreviousScoreNumber

- **Field API Name:** `ssot__PreviousScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric score value. Represents latest-1th score for the category.

### RiskCodeSetBundleValueId

- **Field API Name:** `RiskCodeSetBundleValueId__c`
- **Data Type:** TEXT
- **Description:** The code set bundle that represents the value that determines the severity of the risk, such as high, medium, or low.

### RiskCodeSetValueId

- **Field API Name:** `RiskCodeSetValueId__c`
- **Data Type:** TEXT
- **Description:** The code set that represents the value that determines the severity of the risk, such as high, medium, or low.

### RiskEndDateTime

- **Field API Name:** `RiskEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time after which the subject is no longer at risk of the outcome.

### RiskNumericValueNbr

- **Field API Name:** `RiskNumericValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** The value that quantifies the severity of the health risk.

### RiskOutcomeCodeSetBundleId

- **Field API Name:** `RiskOutcomeCodeSetBundleId__c`
- **Data Type:** TEXT
- **Description:** The code set bundle that represents the possible outcome of a risk evaluation.

### RiskOutcomeCodeSetId

- **Field API Name:** `RiskOutcomeCodeSetId__c`
- **Data Type:** TEXT
- **Description:** The code set that represents the possible outcome of a risk evaluation.

### RiskRangeMaximumValueNbr

- **Field API Name:** `RiskRangeMaximumValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** The end of the range until which the subject is at risk of the evaluation outcome.

### RiskRangeMinimumValueNbr

- **Field API Name:** `RiskRangeMinimumValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** The starting point of the range at which the subject is at risk of the evaluation outcome.

### RiskRangeUomId

- **Field API Name:** `RiskRangeUomId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the risk range.

### RiskStartDateTime

- **Field API Name:** `RiskStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time from when the subject is at risk of the outcome.

### RiskValueType

- **Field API Name:** `RiskValueType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of the health risk evaluation outcome value. Possible values are: Probable, Qualitative, Relative. The default value is Probable.

### ScoreAndDate

- **Field API Name:** `ssot__ScoreAndDate__c`
- **Data Type:** TEXT
- **Description:** Concatenation of current score and date field value, which is being used for the record history tracking.

### ScoreCategoryId

- **Field API Name:** `ssot__ScoreCategoryId__c`
- **Data Type:** TEXT
- **Description:** Defines score category. It is a lookup to ScoreCategory entity.

### ScoreChangePercent

- **Field API Name:** `ssot__ScoreChangePercent__c`
- **Data Type:** DOUBLE
- **Description:** Percentage change from last score to latest score.

### SubjectId

- **Field API Name:** `ssot__SubjectId__c`
- **Data Type:** TEXT
- **Description:** Polymorphic Master detail to Account, Contact, Lead.

### SubjectObject

- **Field API Name:** `ssot__SubjectObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Subject field record.
