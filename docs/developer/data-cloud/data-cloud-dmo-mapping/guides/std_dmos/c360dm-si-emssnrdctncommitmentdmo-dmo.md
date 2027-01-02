---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1e8c7e122453054c60a6a65bd6a1dd09d61e5c5237d7912637e7a23b7c877ab
title: Emssn Rdctn Commitment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-emssnrdctncommitmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emssnrdctncommitmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec8a9830b33528c5947722e2bcf919215e699a49384eb1dcc6df8552eaf0f4eb
products:
  - Data 360
---
# Emssn Rdctn Commitment DMO

Represents information about a company's commitment to reducing its carbon emissions. This commitment is in line with the Paris Agreement’s goal to achieve a low-carbon future.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EmssnRdctnCommitment_std__dlm`  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CommitmentLetterId** has a FOREIGNKEY relationship with the [Content Document DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contentdocumentdmo-dmo.md) `Id` field.
- **PrimaryContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.


## Fields

- [ApprovalDate](#approvaldate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommitmentLetterId](#commitmentletterid)
- [CommitmentProgram](#commitmentprogram)
- [CommitmentType](#commitmenttype)
- [CompanyBusinessRegion](#companybusinessregion)
- [CompanyEmployeeCount](#companyemployeecount)
- [CompanySector](#companysector)
- [CompanyType](#companytype)
- [CustomCommitmentProgram](#customcommitmentprogram)
- [CustomCommitmentType](#customcommitmenttype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmssnRdctnCommitmentName](#emssnrdctncommitmentname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsSmallandMediumEnterprise](#issmallandmediumenterprise)
- [IsTargetUsedForForecasting](#istargetusedforforecasting)
- [KQ_CommitmentLetterId](#kq_commitmentletterid)
- [KQ_Id](#kq_id)
- [KQ_PrimaryContactId](#kq_primarycontactid)
- [PrimaryContactId](#primarycontactid)
- [Status](#status)
- [TargetSettingDueDate](#targetsettingduedate)

### ApprovalDate

- **Field API Name:** `ApprovalDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the approval date in the YYYY-MM-DD format.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommitmentLetterId

- **Field API Name:** `CommitmentLetterId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CommitmentProgram

- **Field API Name:** `CommitmentProgram__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the commitment program.

### CommitmentType

- **Field API Name:** `CommitmentType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the commitment type.

### CompanyBusinessRegion

- **Field API Name:** `CompanyBusinessRegion__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the company business region.

### CompanyEmployeeCount

- **Field API Name:** `CompanyEmployeeCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of company employees for this record.

### CompanySector

- **Field API Name:** `CompanySector__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the company sector.

### CompanyType

- **Field API Name:** `CompanyType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the company type.

### CustomCommitmentProgram

- **Field API Name:** `CustomCommitmentProgram__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the custom commitment program.

### CustomCommitmentType

- **Field API Name:** `CustomCommitmentType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the custom commitment type.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EmssnRdctnCommitmentName

- **Field API Name:** `EmssnRdctnCommitmentName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the emssn rdctn commitment name.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsSmallandMediumEnterprise

- **Field API Name:** `IsSmallandMediumEnterprise__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is smalland medium enterprise (true) or not (false).

### IsTargetUsedForForecasting

- **Field API Name:** `IsTargetUsedForForecasting__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is target used for forecasting (true) or not (false).

### KQ_CommitmentLetterId

- **Field API Name:** `KQ_CommitmentLetterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CommitmentLetterId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PrimaryContactId

- **Field API Name:** `KQ_PrimaryContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrimaryContactId

### PrimaryContactId

- **Field API Name:** `PrimaryContactId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of this record.

### TargetSettingDueDate

- **Field API Name:** `TargetSettingDueDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the target setting due date in the YYYY-MM-DD format.
