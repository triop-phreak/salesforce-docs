---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f7eadf4ad6aa63b6d05e4c2d5e0c75c75e31c6ad7ba047426fb069298a03992
title: Compliance Audit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-complianceauditdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complianceauditdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff662282d05033c853424d77097497338572c17b9535979392c2902d490baec7
products:
  - Data 360
---
# Compliance Audit DMO

The master compliance audit record.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ComplianceAudit_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RequestedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **RequestedById** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **ParentId** has a FOREIGNKEY relationship with the [Compliance Audit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complianceauditdmo-dmo.md) `Id` field.


## Fields

- [AuditExecEndDate](#auditexecenddate)
- [AuditExecStartDate](#auditexecstartdate)
- [AuditObsEndDate](#auditobsenddate)
- [AuditObsStartDate](#auditobsstartdate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ComplianceAuditName](#complianceauditname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ParentId](#kq_parentid)
- [KQ_RequestedById](#kq_requestedbyid)
- [ParentId](#parentid)
- [RequestedById](#requestedbyid)
- [RequestedByObjectText](#requestedbyobjecttext)
- [Status](#status)
- [Type](#type)

### AuditExecEndDate

- **Field API Name:** `AuditExecEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the Compliance Audit execution.

### AuditExecStartDate

- **Field API Name:** `AuditExecStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the Compliance Audit execution.

### AuditObsEndDate

- **Field API Name:** `AuditObsEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the Compliance Audit observation.

### AuditObsStartDate

- **Field API Name:** `AuditObsStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the Compliance Audit observation.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ComplianceAuditName

- **Field API Name:** `ComplianceAuditName__c`
- **Data Type:** TEXT
- **Description:** The name of the Compliance Audit.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** The detailed explanation of the Compliance Audit.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentId

- **Field API Name:** `KQ_ParentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentId

### KQ_RequestedById

- **Field API Name:** `KQ_RequestedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RequestedById

### ParentId

- **Field API Name:** `ParentId__c`
- **Data Type:** TEXT
- **Description:** Self reference for the compliance audit.

### RequestedById

- **Field API Name:** `RequestedById__c`
- **Data Type:** TEXT
- **Description:** The user who requested the Compliance Audit.

### RequestedByObjectText

- **Field API Name:** `RequestedByObjectText__c`
- **Data Type:** TEXT
- **Description:** The type of requestor. For example, User or UserGroup.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of the Compliance Audit such as Planning, Fieldwork, Reporting, Closed, and Cancelled.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The type of the Compliance Audit such as Internal Audit, External Audit, Compliance Certification, Regulatory Assessment, Vendor Assessment, and Observation Dry-Run.
