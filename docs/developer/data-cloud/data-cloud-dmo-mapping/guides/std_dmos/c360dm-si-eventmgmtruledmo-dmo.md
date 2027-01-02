---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1878fdd3283a266810c94ddbd7f0e462e6eacfbe6fff38a5b8af5cb48879133
title: Event Mgmt Rule DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-eventmgmtruledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-eventmgmtruledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6becd9a578d1c8abe814ae76d6736011f26f27dcbcd7e9a8967f9e2c6c623b77
products:
  - Data 360
---
# Event Mgmt Rule DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EventMgmtRule_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ComplianceControlId** has a FOREIGNKEY relationship with the [Compliance Control DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancecontroldmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ComplianceControlId](#compliancecontrolid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsConditionDefinedManually](#isconditiondefinedmanually)
- [KQ_ComplianceControlId](#kq_compliancecontrolid)
- [KQ_Id](#kq_id)
- [MessageText](#messagetext)
- [SeverityType](#severitytype)
- [StartDateTime](#startdatetime)
- [Status](#status)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ComplianceControlId

- **Field API Name:** `ComplianceControlId__c`
- **Data Type:** TEXT
- **Description:** Specifies the underlying compliance logic associated with the rule.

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
- **Description:** Specifies the purpose of the rule.

### EndDateTime

- **Field API Name:** `EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the rule expires and is no longer evaluated.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Id of the DMO

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsConditionDefinedManually

- **Field API Name:** `IsConditionDefinedManually__c`
- **Data Type:** BOOLEAN
- **Description:** Specifies whether the rule was created using the standard process (True) or not (False). For example, if the rule is created using the Event Management Custom UI feature, the value is set to False.

### KQ_ComplianceControlId

- **Field API Name:** `KQ_ComplianceControlId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ComplianceControlId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MessageText

- **Field API Name:** `MessageText__c`
- **Data Type:** TEXT
- **Description:** The text to display when rule validation fails. This text includes the rule failure reason.

### SeverityType

- **Field API Name:** `SeverityType__c`
- **Data Type:** TEXT
- **Description:** Specifies the impact level of rule failure. The value can be Error or Warning.

### StartDateTime

- **Field API Name:** `StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the rule becomes effective and eligible for evaluation.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of the rule at the time of creation.
