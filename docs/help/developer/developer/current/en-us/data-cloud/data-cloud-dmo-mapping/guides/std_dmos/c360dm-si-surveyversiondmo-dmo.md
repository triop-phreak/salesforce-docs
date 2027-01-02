---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20b5dda44cc176ffd5da9ad4df12ca9365b83327342c2e816ffbdf132f4895b8
title: Survey Version DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-surveyversiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyversiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 505487dd66e1adf517eea162f9bf2ffa88b3776954dfe0c8bb492f1295020ea7
products:
  - Data 360
---
# Survey Version DMO

## Object Properties

**Object API Name:** `ssot__SurveyVersion__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SurveyId** has a FOREIGNKEY relationship with the [Survey DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_SurveyId](#kq_surveyid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [SurveyId](#surveyid)
- [SurveyStatus](#surveystatus)
- [VersionNumber](#versionnumber)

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
- **Description:** The description of this survey version.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SurveyVersion record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SurveyId

- **Field API Name:** `KQ_SurveyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SurveyId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the survey that appears in the UI.

### SurveyId

- **Field API Name:** `ssot__SurveyId__c`
- **Data Type:** TEXT
- **Description:** The ID of the survey associated with the survey version.

### SurveyStatus

- **Field API Name:** `ssot__SurveyStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the survey. Possible values include: - Active - Draft - Obsolete - InvalidDraft.

### VersionNumber

- **Field API Name:** `ssot__VersionNumber__c`
- **Data Type:** DOUBLE
- **Description:** The version number of the survey.
