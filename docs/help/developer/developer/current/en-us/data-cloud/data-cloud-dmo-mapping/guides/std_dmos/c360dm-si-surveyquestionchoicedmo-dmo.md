---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 724483d120b3264c1e5df421a5eeb9b3fc4325571214210ce0429d445eaa72b2
title: Survey Question Choice DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-surveyquestionchoicedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyquestionchoicedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e46ed9e6cf590a6055420ffff818b5e1a09b8984a65e8631ef4b8206f0b1bc1
products:
  - Data 360
---
# Survey Question Choice DMO

A Salesforce Survey can include different types of questions, such as Rating, Multi-Select, and others. Each of these questions provides users with various answer choices to select from. This specific entity is used to store those answer choices.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SurveyQuestionChoice_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SurveyQuestionId** has a FOREIGNKEY relationship with the [Survey Question DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyquestiondmo-dmo.md) `Id` field.
- **SurveyVersionId** has a FOREIGNKEY relationship with the [Survey Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyversiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChoiceName](#choicename)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeveloperName](#developername)
- [DisplayOrderNbr](#displayordernbr)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_SurveyQuestionId](#kq_surveyquestionid)
- [KQ_SurveyVersionId](#kq_surveyversionid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [SurveyQuestionId](#surveyquestionid)
- [SurveyVersionId](#surveyversionid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChoiceName

- **Field API Name:** `ChoiceName__c`
- **Data Type:** TEXT
- **Description:** The name of the choice that appears in the UI.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created this record.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeveloperName

- **Field API Name:** `DeveloperName__c`
- **Data Type:** TEXT
- **Description:** The unique name for the choice.

### DisplayOrderNbr

- **Field API Name:** `DisplayOrderNbr__c`
- **Data Type:** DOUBLE
- **Description:** The sequence in which the choice is displayed.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SurveyQuestionChoice record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SurveyQuestionId

- **Field API Name:** `KQ_SurveyQuestionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SurveyQuestionId

### KQ_SurveyVersionId

- **Field API Name:** `KQ_SurveyVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SurveyVersionId

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who last modified this record.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### SurveyQuestionId

- **Field API Name:** `SurveyQuestionId__c`
- **Data Type:** TEXT
- **Description:** The ID of the survey question this choice belongs to.

### SurveyVersionId

- **Field API Name:** `SurveyVersionId__c`
- **Data Type:** TEXT
- **Description:** The ID of the survey version.
