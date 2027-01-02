---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf52f3a2aee9dbb3e7a794e2f05776d31e35b59d53570d49ba3841886df140cb
title: Abn Experimentation Cohort Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-abnexperimentationcohortsummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-abnexperimentationcohortsummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f792a9b7698814fd1f37c7acd733cefda61f6779a4402259315b8eee88a97046
products:
  - Data 360
---
# Abn Experimentation Cohort Summary DMO

An output DMO for collecting experimentation cohort summary data. The purpose is to collect experimentation data per cohort

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AbnExperimentationCohortSummary_std__dlm`  
**Availability:** Available in 258 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AbnExperimentId** has a FOREIGNKEY relationship with the [Experiment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-abnexperimentdmo-dmo.md) `Id` field.
- **AbnExperimentCohortId** has a FOREIGNKEY relationship with the [Experiment Cohort DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-abnexperimentcohortdmo-dmo.md) `Id` field.


## Fields

- [AbnExperimentCohortId](#abnexperimentcohortid)
- [AbnExperimentId](#abnexperimentid)
- [AssignedParticipantsCount](#assignedparticipantscount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExperimentAnalysisStatusTxt](#experimentanalysisstatustxt)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AbnExperimentCohortId](#kq_abnexperimentcohortid)
- [KQ_AbnExperimentId](#kq_abnexperimentid)
- [KQ_Id](#kq_id)
- [LastUpdatedDateTime](#lastupdateddatetime)
- [ProbabilityToBeatAllPercent](#probabilitytobeatallpercent)
- [ProbabilityToBeatControlPercent](#probabilitytobeatcontrolpercent)
- [ScoreType](#scoretype)

### AbnExperimentCohortId

- **Field API Name:** `AbnExperimentCohortId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AbnExperimentId

- **Field API Name:** `AbnExperimentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AssignedParticipantsCount

- **Field API Name:** `AssignedParticipantsCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of assigned participants for this record.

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

### ExperimentAnalysisStatusTxt

- **Field API Name:** `ExperimentAnalysisStatusTxt__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the experiment analysis status txt.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

- **Field API Name:** `LastUpdatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last updated date time.

### ProbabilityToBeatAllPercent

- **Field API Name:** `ProbabilityToBeatAllPercent__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the probability to beat all percent. Do not include currency symbols or commas.

### ProbabilityToBeatControlPercent

- **Field API Name:** `ProbabilityToBeatControlPercent__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the probability to beat control percent. Do not include currency symbols or commas.

### ScoreType

- **Field API Name:** `ScoreType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the score type.
