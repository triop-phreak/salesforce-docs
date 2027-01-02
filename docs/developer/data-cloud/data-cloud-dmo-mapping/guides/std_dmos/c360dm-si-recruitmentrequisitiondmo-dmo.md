---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e64d6bc9c1df10bc89055a727467d402cf3838ab0318049d5718d06d403a89bb
title: Recruitment Requisition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-recruitmentrequisitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-recruitmentrequisitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 472c82465360e02f25f557e8a4dc2fa6b427cd818a7b3a4d64674fa68e821dcc
products:
  - Data 360
---
# Recruitment Requisition DMO

## Object Properties

**Object API Name:** `ssot__RecruitmentRequisition__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [ApprovalDateTime](#approvaldatetime)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DefaultPostingLanguage](#defaultpostinglanguage)
- [ExpectedHireDate](#expectedhiredate)
- [ExternalVacancyTitle](#externalvacancytitle)
- [ExternalVacancyTitleName](#externalvacancytitlename)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [OwnerId](#ownerid)
- [RecruitmentReqApprvlStatus](#recruitmentreqapprvlstatus)
- [RecruitmentReqState](#recruitmentreqstate)
- [RecruitmentRequisitionType](#recruitmentrequisitiontype)
- [RecruitmentReqVacancyType](#recruitmentreqvacancytype)
- [RequisitionIdentifier](#requisitionidentifier)
- [VacancyCount](#vacancycount)
- [VacancyDescription](#vacancydescription)
- [VacancyTitleName](#vacancytitlename)

### ApprovalDateTime

- **Field API Name:** `ApprovalDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the recruitment requisition was approved.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** User who created the record.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DefaultPostingLanguage

- **Field API Name:** `ssot__DefaultPostingLanguage__c`
- **Data Type:** TEXT
- **Description:** The default language for vacancy information on a recruitment portal when it can't be shown in the user's selected language. For example, English, Spanish, French.

### ExpectedHireDate

- **Field API Name:** `ssot__ExpectedHireDate__c`
- **Data Type:** DATEONLY
- **Description:** The expected start date for an employee or a provider recruited for the vacancy.

### ExternalVacancyTitle

- **Field API Name:** `ssot__ExternalVacancyTitle__c`
- **Data Type:** TEXT
- **Description:** The title of the recruitment requisition. Maximum size is 255 characters.

### ExternalVacancyTitleName

- **Field API Name:** `ssot__ExternalVacancyTitleName__c`
- **Data Type:** TEXT
- **Description:** The title of the vacancy on external recruitment portals.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this RecruitmentRequisition record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** ID of the record owner.

### RecruitmentReqApprvlStatus

- **Field API Name:** `ssot__RecruitmentReqApprvlStatus__c`
- **Data Type:** TEXT
- **Description:** The approval status of the recruitment requisition. For example, Pre-Approved, Approved, Rejected.

### RecruitmentReqState

- **Field API Name:** `ssot__RecruitmentReqState__c`
- **Data Type:** TEXT
- **Description:** The state of the recruitment requisition. For example, Draft, Screening, Interview, Offer Pending.

### RecruitmentRequisitionType

- **Field API Name:** `ssot__RecruitmentRequisitionType__c`
- **Data Type:** TEXT
- **Description:** The type of the recruitment requisition. For example, Position Recruitment, Provider Requistion.

### RecruitmentReqVacancyType

- **Field API Name:** `ssot__RecruitmentReqVacancyType__c`
- **Data Type:** TEXT
- **Description:** The type of vacancy in the recruitment requisition. For example, Part Time, Full Time.

### RequisitionIdentifier

- **Field API Name:** `ssot__RequisitionIdentifier__c`
- **Data Type:** TEXT
- **Description:** The name of the recruitment requisition. The name is unique in a Salesforce org.

### VacancyCount

- **Field API Name:** `ssot__VacancyCount__c`
- **Data Type:** DOUBLE
- **Description:** The numbers of vacancies in the recruitment requisition.

### VacancyDescription

- **Field API Name:** `ssot__VacancyDescription__c`
- **Data Type:** TEXT
- **Description:** The description of the vacancy for which you want to recruit.

### VacancyTitleName

- **Field API Name:** `ssot__VacancyTitleName__c`
- **Data Type:** TEXT
- **Description:** The title of the vacancy in the recruitment requisition.
