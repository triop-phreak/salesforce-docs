---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df39705c5ef7c0e7d4edec11105d7b1c74b4370892e6780d3f0e5f698d93b99b
title: Risk Eval Survey Invt DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-riskevalsurveyinvtdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-riskevalsurveyinvtdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfd45a57bb9d08ed77204b062e8276534d94c05e3c870a0e6ccbe0e79af8f694
products:
  - Data 360
---
# Risk Eval Survey Invt DMO

Represents a single, trackable invitation sent to a specific user, group, or contact to participate in a parent risk evaluation. It manages the lifecycle of that request, from sending the survey link to tracking the completion of the response. This allows one evaluation to gather feedback from multiple participants.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RiskEvalSurveyInvt_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RiskEvaluation** has a FOREIGNKEY relationship with the [Risk Evaluation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-riskevaluationdmo-dmo.md) `Id` field.
- **SurveyInvitation** has a FOREIGNKEY relationship with the [Survey Invitation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyinvitationdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_RiskEvaluation](#kq_riskevaluation)
- [KQ_SurveyInvitation](#kq_surveyinvitation)
- [RiskEvaluation](#riskevaluation)
- [SurveyInvitation](#surveyinvitation)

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
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RiskEvaluation

- **Field API Name:** `KQ_RiskEvaluation__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RiskEvaluation

### KQ_SurveyInvitation

- **Field API Name:** `KQ_SurveyInvitation__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SurveyInvitation

### RiskEvaluation

- **Field API Name:** `RiskEvaluation__c`
- **Data Type:** TEXT
- **Description:** The master risk evaluation record associated with the survey invitation links.

### SurveyInvitation

- **Field API Name:** `SurveyInvitation__c`
- **Data Type:** TEXT
- **Description:** The specific survey invitation for the master risk evaluation.
