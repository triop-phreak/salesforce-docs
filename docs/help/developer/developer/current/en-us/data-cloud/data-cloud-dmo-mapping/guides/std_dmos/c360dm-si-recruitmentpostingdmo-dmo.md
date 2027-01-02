---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee52fd746ceb5f082587d7afbde5fe3fa7aa02f8069f520e4cb28efde01434bc
title: Recruitment Posting DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-recruitmentpostingdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-recruitmentpostingdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9c35c3af73d66b683cd33b8e54107fe7fa3b6a83259a3315453fdfc55b1adf0
products:
  - Data 360
---
# Recruitment Posting DMO

## Object Properties

**Object API Name:** `ssot__RecruitmentPosting__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RecruitmentRequisitionId** has a FOREIGNKEY relationship with the [Recruitment Requisition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-recruitmentrequisitiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_RecruitmentRequisitionId](#kq_recruitmentrequisitionid)
- [Name](#name)
- [PostingTitleText](#postingtitletext)
- [RecruitmentPostCndSrcType](#recruitmentpostcndsrctype)
- [RecruitmentPostingStatus](#recruitmentpostingstatus)
- [RecruitmentPostType](#recruitmentposttype)
- [RecruitmentRequisitionId](#recruitmentrequisitionid)
- [StartDate](#startdate)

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the posting.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which the vacancy is removed from recruitment portals.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this RecruitmentPosting record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RecruitmentRequisitionId

- **Field API Name:** `KQ_RecruitmentRequisitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RecruitmentRequisitionId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the recruitment posting.

### PostingTitleText

- **Field API Name:** `ssot__PostingTitleText__c`
- **Data Type:** TEXT
- **Description:** The text content for the posting title of the recruitment posting. Maximum size is 255 characters.

### RecruitmentPostCndSrcType

- **Field API Name:** `ssot__RecruitmentPostCndSrcType__c`
- **Data Type:** TEXT
- **Description:** The unique key for the internal or external recruitment portal where the vacancy is advertised. For example, Monster, LinkedIn.

### RecruitmentPostingStatus

- **Field API Name:** `ssot__RecruitmentPostingStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the recruitment posting.

### RecruitmentPostType

- **Field API Name:** `ssot__RecruitmentPostType__c`
- **Data Type:** TEXT
- **Description:** The type of recruitment posting.

### RecruitmentRequisitionId

- **Field API Name:** `ssot__RecruitmentRequisitionId__c`
- **Data Type:** TEXT
- **Description:** The recruitment requisition associated with this recruitment posting.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which the vacancy is advertised on recruitment portals.
