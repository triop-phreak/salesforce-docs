---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee1c80425d00b5783d478d3149dc9298e6b596b03778ffbc859d916e5102c862
title: Experimentation Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-abnexperimentationsummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-abnexperimentationsummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be9db789dca4145debe5c9318a8f4bdffdde1586e47639a79b76fa4bab833351
products:
  - Data 360
---
# Experimentation Summary DMO

## Object Properties

**Object API Name:** `ssot__AbnExperimentationSummary__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AbnExperimentCohortId** has a FOREIGNKEY relationship with the [Experiment Cohort DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-abnexperimentcohortdmo-dmo.md) `Id` field.
- **AbnExperimentId** has a FOREIGNKEY relationship with the [Experiment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-abnexperimentdmo-dmo.md) `Id` field.


## Fields

- [AbnExperimentCohortId](#abnexperimentcohortid)
- [AbnExperimentId](#abnexperimentid)
- [AssignedParticipantsCount](#assignedparticipantscount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CredibleIntervalLowerNumber](#credibleintervallowernumber)
- [CredibleIntervalUpperNumber](#credibleintervaluppernumber)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExperimentAnalysisStatus](#experimentanalysisstatus)
- [ExperimentSummaryMetricType](#experimentsummarymetrictype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsPrimary](#isprimary)
- [KQ_AbnExperimentCohortId](#kq_abnexperimentcohortid)
- [KQ_AbnExperimentId](#kq_abnexperimentid)
- [KQ_Id](#kq_id)
- [LastUpdatedDateTime](#lastupdateddatetime)
- [MaxMetricValueNumber](#maxmetricvaluenumber)
- [MeanMetricValueNumber](#meanmetricvaluenumber)
- [MetricId](#metricid)
- [MetricName](#metricname)
- [MetricValueNumber](#metricvaluenumber)
- [MinMetricValueNumber](#minmetricvaluenumber)
- [ProbabilityToBeatAllPercent](#probabilitytobeatallpercent)
- [ProbabilityToBeatControlPercent](#probabilitytobeatcontrolpercent)
- [SignalDenominatorValueNumber](#signaldenominatorvaluenumber)
- [SignalNumeratorValueNumber](#signalnumeratorvaluenumber)
- [VarianceNumber](#variancenumber)

### AbnExperimentCohortId

- **Field API Name:** `ssot__AbnExperimentCohortId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AbnExperimentId

- **Field API Name:** `ssot__AbnExperimentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AssignedParticipantsCount

- **Field API Name:** `ssot__AssignedParticipantsCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of assigned participants for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CredibleIntervalLowerNumber

- **Field API Name:** `ssot__CredibleIntervalLowerNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the credible interval lower number. Do not include currency symbols or commas.

### CredibleIntervalUpperNumber

- **Field API Name:** `ssot__CredibleIntervalUpperNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the credible interval upper number. Do not include currency symbols or commas.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExperimentAnalysisStatus

- **Field API Name:** `ssot__ExperimentAnalysisStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the experiment analysis status.

### ExperimentSummaryMetricType

- **Field API Name:** `ssot__ExperimentSummaryMetricType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the experiment summary metric type.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsPrimary

- **Field API Name:** `ssot__IsPrimary__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is primary (true) or not (false).

### KQ_AbnExperimentCohortId

- **Field API Name:** `KQ_AbnExperimentCohortId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AbnExperimentCohortId

### KQ_AbnExperimentId

- **Field API Name:** `KQ_AbnExperimentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AbnExperimentId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastUpdatedDateTime

- **Field API Name:** `ssot__LastUpdatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last updated date time.

### MaxMetricValueNumber

- **Field API Name:** `ssot__MaxMetricValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the max metric value number. Do not include currency symbols or commas.

### MeanMetricValueNumber

- **Field API Name:** `ssot__MeanMetricValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the mean metric value number. Do not include currency symbols or commas.

### MetricId

- **Field API Name:** `ssot__MetricId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MetricName

- **Field API Name:** `ssot__MetricName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the metric name.

### MetricValueNumber

- **Field API Name:** `ssot__MetricValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the metric value number. Do not include currency symbols or commas.

### MinMetricValueNumber

- **Field API Name:** `ssot__MinMetricValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the min metric value number. Do not include currency symbols or commas.

### ProbabilityToBeatAllPercent

- **Field API Name:** `ssot__ProbabilityToBeatAllPercent__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the probability to beat all percent. Do not include currency symbols or commas.

### ProbabilityToBeatControlPercent

- **Field API Name:** `ssot__ProbabilityToBeatControlPercent__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the probability to beat control percent. Do not include currency symbols or commas.

### SignalDenominatorValueNumber

- **Field API Name:** `ssot__SignalDenominatorValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the signal denominator value number. Do not include currency symbols or commas.

### SignalNumeratorValueNumber

- **Field API Name:** `ssot__SignalNumeratorValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the signal numerator value number. Do not include currency symbols or commas.

### VarianceNumber

- **Field API Name:** `ssot__VarianceNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the variance number. Do not include currency symbols or commas.
