---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a2969e7e58859ac201fe435552cadcc884d941b96bbdf0a25e5ffdaa9d0dce0
title: Survey Page DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-surveypagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveypagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc498cad3197a8be552776ee8d205927af2291f9bf3958d1d93eb1acfbc1ba20
products:
  - Data 360
---
# Survey Page DMO

## Object Properties

**Object API Name:** `ssot__SurveyPage__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SurveyVersionId** has a FOREIGNKEY relationship with the [Survey Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyversiondmo-dmo.md) `Id` field.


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
- [KQ_SurveyVersionId](#kq_surveyversionid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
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
- **Description:** Description of the Survey Page.

### DisplayOrderNumber

- **Field API Name:** `ssot__DisplayOrderNumber__c`
- **Data Type:** DOUBLE
- **Description:** Display Order of the Survey Page.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SurveyPage record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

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
- **Description:** The name of the survey page that appears in the UI.

### SurveyVersionId

- **Field API Name:** `ssot__SurveyVersionId__c`
- **Data Type:** TEXT
- **Description:** The version of the survey that the page belongs to.
