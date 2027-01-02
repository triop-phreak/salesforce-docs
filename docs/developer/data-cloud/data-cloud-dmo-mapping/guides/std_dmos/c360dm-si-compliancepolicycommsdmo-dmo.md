---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ffd0f375f29ed0e00370e42f1046538371a9f40b99db8cbf0323c00e1e22d93
title: Compliance Policy Communication DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-compliancepolicycommsdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancepolicycommsdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 515e39845a9a2d62283eb7fdc92c6f240b41b86276418e1b597326ca57f470ec
products:
  - Data 360
---
# Compliance Policy Communication DMO

Represents the actual policy or communication being distributed, such as a new work-from-home policy. It is the primary record for a specific policy announcement.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CompliancePolicyCommunication_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CompliancePolicyVersionId** has a FOREIGNKEY relationship with the [Compliance Policy Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancepolicyversiondmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompliancePolicyVersionId](#compliancepolicyversionid)
- [CreatedById](#createdbyid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CompliancePolicyVersionId](#kq_compliancepolicyversionid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [PolicyCommunicationName](#policycommunicationname)
- [StartDate](#startdate)
- [Status](#status)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompliancePolicyVersionId

- **Field API Name:** `CompliancePolicyVersionId__c`
- **Data Type:** TEXT
- **Description:** The compliance policy version of the policy communication.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** User who created the policy communication.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** End date of the communication.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CompliancePolicyVersionId

- **Field API Name:** `KQ_CompliancePolicyVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CompliancePolicyVersionId

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PolicyCommunicationName

- **Field API Name:** `PolicyCommunicationName__c`
- **Data Type:** TEXT
- **Description:** Name of the policy communication.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** Start date of the communication.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Status of the policy communication. For example, Active, Draft, Completed.
