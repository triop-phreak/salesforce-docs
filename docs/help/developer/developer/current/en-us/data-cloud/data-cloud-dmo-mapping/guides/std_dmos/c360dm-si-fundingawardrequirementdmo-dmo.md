---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3134526f6fd882c327c3d4e1157b871b77a01f65486082bceed6efa1fb2a1b1
title: Funding Award Requirement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-fundingawardrequirementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fundingawardrequirementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bf0fba0f522ce4be6cac4f81e54a786b80372ac7a7fcbbd754e77a8f6f81b2c
products:
  - Data 360
---
# Funding Award Requirement DMO

## Object Properties

**Object API Name:** `ssot__FundingAwardRequirement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FundingDisbursementId** has a FOREIGNKEY relationship with the [Funding Award Disbursement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fundingawarddisbursementdmo-dmo.md) `Id` field.
- **FundingAwardId** has a FOREIGNKEY relationship with the [Funding Award DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fundingawarddmo-dmo.md) `Id` field.
- **AssignedUserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **AssignedContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.


## Fields

- [ApprovalStatus](#approvalstatus)
- [AssignedContactId](#assignedcontactid)
- [AssignedUserId](#assigneduserid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DueDateTime](#duedatetime)
- [FundingAwardId](#fundingawardid)
- [FundingAwardReqStatus](#fundingawardreqstatus)
- [FundingAwardReqType](#fundingawardreqtype)
- [FundingDisbursementId](#fundingdisbursementid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsSubmitted](#issubmitted)
- [KQ_AssignedContactId](#kq_assignedcontactid)
- [KQ_AssignedUserId](#kq_assigneduserid)
- [KQ_FundingAwardId](#kq_fundingawardid)
- [KQ_FundingDisbursementId](#kq_fundingdisbursementid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [SubmittedDateTime](#submitteddatetime)

### ApprovalStatus

- **Field API Name:** `ssot__ApprovalStatus__c`
- **Data Type:** TEXT
- **Description:** The approval status the information that's submitted against the requirements.

### AssignedContactId

- **Field API Name:** `ssot__AssignedContactId__c`
- **Data Type:** TEXT
- **Description:** The ID of the person who is responsible for submitting the requirement.

### AssignedUserId

- **Field API Name:** `ssot__AssignedUserId__c`
- **Data Type:** TEXT
- **Description:** The user who submits the funding requirement.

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

### DueDateTime

- **Field API Name:** `ssot__DueDateTime__c`
- **Data Type:** DATETIME
- **Description:** The last date and time of submitting the requirement.

### FundingAwardId

- **Field API Name:** `ssot__FundingAwardId__c`
- **Data Type:** TEXT
- **Description:** The funding award that's associated with the funding requirement.

### FundingAwardReqStatus

- **Field API Name:** `ssot__FundingAwardReqStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the funding requirement.

### FundingAwardReqType

- **Field API Name:** `ssot__FundingAwardReqType__c`
- **Data Type:** TEXT
- **Description:** The type of funding requirement.

### FundingDisbursementId

- **Field API Name:** `ssot__FundingDisbursementId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this FundingAwardRequirement record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsSubmitted

- **Field API Name:** `ssot__IsSubmitted__c`
- **Data Type:** TEXT
- **Description:** Whether the requirement for the funding award was submitted (true) or not (false).

### KQ_AssignedContactId

- **Field API Name:** `KQ_AssignedContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssignedContactId

### KQ_AssignedUserId

- **Field API Name:** `KQ_AssignedUserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssignedUserId

### KQ_FundingAwardId

- **Field API Name:** `KQ_FundingAwardId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FundingAwardId

### KQ_FundingDisbursementId

- **Field API Name:** `KQ_FundingDisbursementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FundingDisbursementId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the funding requirement.

### SubmittedDateTime

- **Field API Name:** `ssot__SubmittedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The actual date and time when the requirement was submitted.
