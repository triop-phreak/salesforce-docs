---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9d4b95252ba4635dca36d6b9f5495080302860dba3f538f97525715e01adb4c
title: Experimentation Daily Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-abnexperimentationdailysummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-abnexperimentationdailysummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85dae6d174a6dc21788b3105cfd5034aefc4de84de27848d1b5b6adce568bcc6
products:
  - Data 360
---
# Experimentation Daily Summary DMO

## Object Properties

**Object API Name:** `ssot__AbnExperimentationDailySummary__dlm`  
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
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExperimentSummaryMetricType](#experimentsummarymetrictype)
- [ForDate](#fordate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsPrimary](#isprimary)
- [KQ_AbnExperimentCohortId](#kq_abnexperimentcohortid)
- [KQ_AbnExperimentId](#kq_abnexperimentid)
- [KQ_Id](#kq_id)
- [LastUpdatedDateTime](#lastupdateddatetime)
- [MetricId](#metricid)
- [MetricName](#metricname)
- [MetricValueNumber](#metricvaluenumber)
- [SignalDenominatorValueNumber](#signaldenominatorvaluenumber)
- [SignalNumeratorValueNumber](#signalnumeratorvaluenumber)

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

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExperimentSummaryMetricType

- **Field API Name:** `ssot__ExperimentSummaryMetricType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the experiment summary metric type.

### ForDate

- **Field API Name:** `ssot__ForDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the for date in the YYYY-MM-DD format.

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

### SignalDenominatorValueNumber

- **Field API Name:** `ssot__SignalDenominatorValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the signal denominator value number. Do not include currency symbols or commas.

### SignalNumeratorValueNumber

- **Field API Name:** `ssot__SignalNumeratorValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the signal numerator value number. Do not include currency symbols or commas.
