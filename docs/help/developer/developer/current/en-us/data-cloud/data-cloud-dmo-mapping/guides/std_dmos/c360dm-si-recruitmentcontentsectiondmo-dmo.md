---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f86b78eb1bc3b36d4f3d3e31f80bce4c8338ead45b5d26dde6ceff5747ad12f0
title: Recruitment Content Section DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-recruitmentcontentsectiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-recruitmentcontentsectiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a2cb4a57baab0f51910bfaada5696aee717b16ee2919cb639024819940fe351
products:
  - Data 360
---
# Recruitment Content Section DMO

## Object Properties

**Object API Name:** `ssot__RecruitmentContentSection__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentText](#contenttext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Language](#language)
- [Name](#name)
- [RecruitmentContentSectionStatus](#recruitmentcontentsectionstatus)
- [RecruitmentContentSectionType](#recruitmentcontentsectiontype)
- [StartDate](#startdate)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentText

- **Field API Name:** `ssot__ContentText__c`
- **Data Type:** TEXT
- **Description:** The content of the recruitment content section.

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
- **Description:** The description of the recruitment content section.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the recruitment content section.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RecruitmentContentSection record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Language

- **Field API Name:** `ssot__Language__c`
- **Data Type:** TEXT
- **Description:** The language of the content.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the recruitment content section.

### RecruitmentContentSectionStatus

- **Field API Name:** `ssot__RecruitmentContentSectionStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the recruitment content section. For example, published, pending.

### RecruitmentContentSectionType

- **Field API Name:** `ssot__RecruitmentContentSectionType__c`
- **Data Type:** TEXT
- **Description:** The type of content. For example, About Company, Job Description,

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the recruitment content section.
