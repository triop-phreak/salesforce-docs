---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c94525aff7ec52f8c2cf28c6ef998bcdeb725d3828b6894917f1cea2d49b9663
title: Survey Question Section DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-surveyquestionsectiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyquestionsectiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09f675d7c66986b9c5380bc54c2179a303efc9e5ab401d7f51cfec3a615d1a42
products:
  - Data 360
---
# Survey Question Section DMO

## Object Properties

**Object API Name:** `ssot__SurveyQuestionSection__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SurveyVersionId** has a FOREIGNKEY relationship with the [Survey Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyversiondmo-dmo.md) `Id` field.
- **SurveyPageId** has a FOREIGNKEY relationship with the [Survey Page DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveypagedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisplayOrderNumber](#displayordernumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_SurveyPageId](#kq_surveypageid)
- [KQ_SurveyVersionId](#kq_surveyversionid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [SurveyPageId](#surveypageid)
- [SurveyVersionId](#surveyversionid)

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
- **Description:** The name of the survey page that appears in the UI. Maximum size is 255 characters.

### DisplayOrderNumber

- **Field API Name:** `ssot__DisplayOrderNumber__c`
- **Data Type:** DOUBLE
- **Description:** Display Order of the Survey Question Section.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SurveyQuestionSection record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SurveyPageId

- **Field API Name:** `KQ_SurveyPageId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SurveyPageId

### KQ_SurveyVersionId

- **Field API Name:** `KQ_SurveyVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SurveyVersionId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The unique API name of this SurveyPage object. Maximum size is 255 characters.

### SurveyPageId

- **Field API Name:** `ssot__SurveyPageId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Survey Page.

### SurveyVersionId

- **Field API Name:** `ssot__SurveyVersionId__c`
- **Data Type:** TEXT
- **Description:** The version of the survey that the page belongs to. This is a One to One (1:1) relationship field. SurveyQuestionSections is the relationship name and Survey Version is the referenced object. Maximum size is 15 characters.
