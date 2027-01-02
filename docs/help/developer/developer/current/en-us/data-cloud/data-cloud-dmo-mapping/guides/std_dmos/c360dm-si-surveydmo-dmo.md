---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c20dc6877e68748b573fa6f9f705e8564632e886692c3be21d8ebc4c3198a8aa
title: Survey DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-surveydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 127a6a73245767c7c654ae3bd4b4359b05ab3ea5832bdd7f442667eeca652cc1
products:
  - Data 360
---
# Survey DMO

## Object Properties

**Object API Name:** `ssot__Survey__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ActiveSurveyVersionId** has a FOREIGNKEY relationship with the [Survey Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyversiondmo-dmo.md) `Id` field.


## Fields

- [ActiveSurveyVersionId](#activesurveyversionid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ActiveSurveyVersionId](#kq_activesurveyversionid)
- [KQ_Id](#kq_id)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [NamePrefix](#nameprefix)
- [SurveyType](#surveytype)

### ActiveSurveyVersionId

- **Field API Name:** `ssot__ActiveSurveyVersionId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Active Survey Version.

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
- **Description:** The description of the survey. This field isn’t visible in the UI.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Survey record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ActiveSurveyVersionId

- **Field API Name:** `KQ_ActiveSurveyVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActiveSurveyVersionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the survey that appears in the UI. This field is read-only from API version 50.0.

### NamePrefix

- **Field API Name:** `ssot__NamePrefix__c`
- **Data Type:** TEXT
- **Description:** Name Prefix.

### SurveyType

- **Field API Name:** `ssot__SurveyType__c`
- **Data Type:** TEXT
- **Description:** Type of the survey. The default value is Survey.
