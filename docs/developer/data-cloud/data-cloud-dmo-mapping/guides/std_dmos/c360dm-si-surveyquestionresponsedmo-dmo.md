---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 037051af37c9779680f16946d9b051e03c5e31845aad2a4b45ce02dca28471a1
title: Survey Question Response DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-surveyquestionresponsedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyquestionresponsedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b1a8626d4cf1e6f4f068c73d8059c64fc2f2b28992056f000152924a02c7e6d
products:
  - Data 360
---
# Survey Question Response DMO

## Object Properties

**Object API Name:** `ssot__SurveyQuestionResponse__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SurveyResponseId** has a FOREIGNKEY relationship with the [Survey Response DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyresponsedmo-dmo.md) `Id` field.
- **SurveyQuestionId** has a FOREIGNKEY relationship with the [Survey Question DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyquestiondmo-dmo.md) `Id` field.


## Fields

- [BooleanValue](#booleanvalue)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Datatype](#datatype)
- [DateTimeValue](#datetimevalue)
- [DateValue](#datevalue)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_SurveyQuestionId](#kq_surveyquestionid)
- [KQ_SurveyResponseId](#kq_surveyresponseid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [NumberValue](#numbervalue)
- [RankNumber](#ranknumber)
- [ResponseValue](#responsevalue)
- [SurveyQuestionId](#surveyquestionid)
- [SurveyResponseId](#surveyresponseid)

### BooleanValue

- **Field API Name:** `ssot__BooleanValue__c`
- **Data Type:** TEXT
- **Description:** Response provided by a participant for a question type which has only two possible values, true and false.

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

### Datatype

- **Field API Name:** `ssot__Datatype__c`
- **Data Type:** TEXT
- **Description:** Datatype of the question response.

### DateTimeValue

- **Field API Name:** `ssot__DateTimeValue__c`
- **Data Type:** DATETIME
- **Description:** Response provided by a participant for a question of the type date time.

### DateValue

- **Field API Name:** `ssot__DateValue__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the date value.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the Survey Question Response.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SurveyQuestionResponse record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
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

### KQ_SurveyResponseId

- **Field API Name:** `KQ_SurveyResponseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SurveyResponseId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Up to the first 250 characters of the response provided by a participant for a text type question. Maximum size is 255 characters.

### NumberValue

- **Field API Name:** `ssot__NumberValue__c`
- **Data Type:** DOUBLE
- **Description:** Response provided by a participant for the following question types: - Net Promoter Score (NPS) - Rating - Score - Slider.

### RankNumber

- **Field API Name:** `ssot__RankNumber__c`
- **Data Type:** DOUBLE
- **Description:** Rank provided by a participant for an answer choice for the ranking question type.

### ResponseValue

- **Field API Name:** `ssot__ResponseValue__c`
- **Data Type:** TEXT
- **Description:** Response provided by a participant for a question.

### SurveyQuestionId

- **Field API Name:** `ssot__SurveyQuestionId__c`
- **Data Type:** TEXT
- **Description:** The ID of the SurveyQuestion that a participant provided an answer for. This is a One to One (1:1) relationship field. SurveyQuestionResponses is the relationship name and Survey Question is the referenced object. Maximum size is 15 characters.

### SurveyResponseId

- **Field API Name:** `ssot__SurveyResponseId__c`
- **Data Type:** TEXT
- **Description:** The ID of the SurveyResponse that is the parent of this SurveyQuestionResponse. This is a One to One (1:1) relationship field. SurveyQuestionResponses is the relationship name and Survey Response is the referenced object. Maximum size is 15 characters.
