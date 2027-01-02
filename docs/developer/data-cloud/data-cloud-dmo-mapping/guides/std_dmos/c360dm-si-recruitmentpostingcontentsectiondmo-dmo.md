---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a4659856428c7621558349b902e8f617f59f671bb12b4edd87dac5c9a175197
title: Recruitment Posting Content Section DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-recruitmentpostingcontentsectiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-recruitmentpostingcontentsectiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f78461aff49db1f9bdf30e48920229822c441fd68eb07084321ca3c81f71bfdd
products:
  - Data 360
---
# Recruitment Posting Content Section DMO

## Object Properties

**Object API Name:** `ssot__RecruitmentPostingContentSection__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RecruitmentPostingId** has a FOREIGNKEY relationship with the [Recruitment Posting DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-recruitmentpostingdmo-dmo.md) `Id` field.
- **RecruitmentContentSectionId** has a FOREIGNKEY relationship with the [Recruitment Content Section DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-recruitmentcontentsectiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_RecruitmentContentSectionId](#kq_recruitmentcontentsectionid)
- [KQ_RecruitmentPostingId](#kq_recruitmentpostingid)
- [Name](#name)
- [RecruitmentContentSectionId](#recruitmentcontentsectionid)
- [RecruitmentPostingId](#recruitmentpostingid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RecruitmentPostingContentSection record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RecruitmentContentSectionId

- **Field API Name:** `KQ_RecruitmentContentSectionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RecruitmentContentSectionId

### KQ_RecruitmentPostingId

- **Field API Name:** `KQ_RecruitmentPostingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RecruitmentPostingId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the recruitment posting content section.

### RecruitmentContentSectionId

- **Field API Name:** `ssot__RecruitmentContentSectionId__c`
- **Data Type:** TEXT
- **Description:** The recruitment content section associated with the recruitment posting content section.

### RecruitmentPostingId

- **Field API Name:** `ssot__RecruitmentPostingId__c`
- **Data Type:** TEXT
- **Description:** The recruitment posting associated with the recruitment posting content section.
