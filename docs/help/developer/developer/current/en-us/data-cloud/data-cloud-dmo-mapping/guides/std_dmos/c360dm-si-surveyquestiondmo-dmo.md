---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53724b7d09178be65723ab78f839e36d36e0d0ed89d851b4f6bbb72d0fa360ae
title: Survey Question DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-surveyquestiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyquestiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95c4a66e8dce576b425d7e92ed9e7ccd2fb93c395d4450c68b8f010d0cc8aebd
products:
  - Data 360
---
# Survey Question DMO

## Object Properties

**Object API Name:** `ssot__SurveyQuestion__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SurveyQuestionSectionId** has a FOREIGNKEY relationship with the [Survey Question Section DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyquestionsectiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisplayOrderNumber](#displayordernumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsDeprecated](#isdeprecated)
- [KQ_Id](#kq_id)
- [KQ_SurveyQuestionSectionId](#kq_surveyquestionsectionid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [SurveyQuestionSectionId](#surveyquestionsectionid)
- [SurveyQuestionType](#surveyquestiontype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The label for the question. Maximum size is 255 characters.

### DisplayOrderNumber

- **Field API Name:** `ssot__DisplayOrderNumber__c`
- **Data Type:** DOUBLE
- **Description:** The order in which the question is displayed.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SurveyQuestion record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsDeprecated

- **Field API Name:** `ssot__IsDeprecated__c`
- **Data Type:** TEXT
- **Description:** Whether the question was deleted from the survey.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SurveyQuestionSectionId

- **Field API Name:** `KQ_SurveyQuestionSectionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SurveyQuestionSectionId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Up to the first 250 characters of the label for the question.

### SurveyQuestionSectionId

- **Field API Name:** `ssot__SurveyQuestionSectionId__c`
- **Data Type:** TEXT
- **Description:** Lookup to the SurveyPage that contains the question. This is a One to One (1:1) relationship field. SurveyQuestions is the relationship name and Survey Question Section is the referenced object. Maximum size is 15 characters.

### SurveyQuestionType

- **Field API Name:** `ssot__SurveyQuestionType__c`
- **Data Type:** TEXT
- **Description:** The type of question. Possible values include: - Boolean - CSAT - Currency - Date - DateTime - FreeText - Image - Matrix - MultipleChoice - MultiSelectPicklist - NPS - Number - Picklist - RadioButton - StackRank - Rating - ShortText - Slider - Toggle Maximum size is 15 characters.
