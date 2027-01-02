---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fb87c20aeca88887edfa5c75c5b1ba539c4ed61b554461f8e7fa9da4486ba46
title: Compliance Control Version DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-compliancecontrolversiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancecontrolversiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c28d51cbd460d6ef3842c9ef7449bd978645f795a82435e93e25099833ad70cc
products:
  - Data 360
---
# Compliance Control Version DMO

Represents the version of the compliance control that implements compliance requirements.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ComplianceControlVersion_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ComplianceControlId** has a FOREIGNKEY relationship with the [Compliance Control DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancecontroldmo-dmo.md) `Id` field.
- **AssignedAdminId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [ApiName](#apiname)
- [AssignedAdminId](#assignedadminid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ComplianceControlId](#compliancecontrolid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [ImplementationContextTxt](#implementationcontexttxt)
- [ImplementerReferenceTxt](#implementerreferencetxt)
- [ImplementerType](#implementertype)
- [InternalOrganizationId](#internalorganizationid)
- [IsDisableComplianceLogging](#isdisablecompliancelogging)
- [KQ_AssignedAdminId](#kq_assignedadminid)
- [KQ_ComplianceControlId](#kq_compliancecontrolid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [Status](#status)

### ApiName

- **Field API Name:** `ApiName__c`
- **Data Type:** TEXT
- **Description:** The unique name of the record in the API.

### AssignedAdminId

- **Field API Name:** `AssignedAdminId__c`
- **Data Type:** TEXT
- **Description:** The admin assigned to configure the compliance procedure.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ComplianceControlId

- **Field API Name:** `ComplianceControlId__c`
- **Data Type:** TEXT
- **Description:** The ID of the related compliance control.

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
- **Description:** The description of the compliance control version.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the compliance control version record.

### ImplementationContextTxt

- **Field API Name:** `ImplementationContextTxt__c`
- **Data Type:** TEXT
- **Description:** The implementation context specified for the compliance control version.

### ImplementerReferenceTxt

- **Field API Name:** `ImplementerReferenceTxt__c`
- **Data Type:** TEXT
- **Description:** The identifier of the implementer reference for the control version.

### ImplementerType

- **Field API Name:** `ImplementerType__c`
- **Data Type:** TEXT
- **Description:** The type of implementer for the control version.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsDisableComplianceLogging

- **Field API Name:** `IsDisableComplianceLogging__c`
- **Data Type:** BOOLEAN
- **Description:** When turned on, logging data isn't recorded on the control version. Default is false.

### KQ_AssignedAdminId

- **Field API Name:** `KQ_AssignedAdminId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssignedAdminId

### KQ_ComplianceControlId

- **Field API Name:** `KQ_ComplianceControlId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ComplianceControlId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `Name__c`
- **Data Type:** TEXT
- **Description:** The name of the compliance control version.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of the compliance control version.
