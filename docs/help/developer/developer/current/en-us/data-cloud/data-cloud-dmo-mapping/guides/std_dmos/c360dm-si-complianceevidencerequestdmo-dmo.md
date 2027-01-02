---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c22d29916727b27f20a423c7c52da5e5666f3b81a2e8cd90e82b228efb30673
title: Compliance Evidence Request DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-complianceevidencerequestdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complianceevidencerequestdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a530b07add6da569bea21aadcd0a558fc645b272c9d62e5d67d56bc959340021
products:
  - Data 360
---
# Compliance Evidence Request DMO

The compliance evidence request record with instructions and due date.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ComplianceEvidenceRequest_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **Assignee** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **Assignee** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **ComplianceAudit** has a FOREIGNKEY relationship with the [Compliance Audit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complianceauditdmo-dmo.md) `Id` field.


## Fields

- [Assignee](#assignee)
- [AssigneeObjectText](#assigneeobjecttext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ComplianceAudit](#complianceaudit)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DueDate](#duedate)
- [Id](#id)
- [InstructionText](#instructiontext)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Assignee](#kq_assignee)
- [KQ_ComplianceAudit](#kq_complianceaudit)
- [KQ_Id](#kq_id)
- [ObservationStatementsText](#observationstatementstext)
- [Priority](#priority)
- [Status](#status)
- [Title](#title)
- [Type](#type)

### Assignee

- **Field API Name:** `Assignee__c`
- **Data Type:** TEXT
- **Description:** The user who has been assigned the compliance evidence request.

### AssigneeObjectText

- **Field API Name:** `AssigneeObjectText__c`
- **Data Type:** TEXT
- **Description:** The type of assignee. For example, User or UserGroup.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ComplianceAudit

- **Field API Name:** `ComplianceAudit__c`
- **Data Type:** TEXT
- **Description:** The master compliance audit record to which this evidence request belongs.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DueDate

- **Field API Name:** `DueDate__c`
- **Data Type:** DATEONLY
- **Description:** The due date for the compliance evidence request.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InstructionText

- **Field API Name:** `InstructionText__c`
- **Data Type:** TEXT
- **Description:** The priority of the compliance evidence request such as High, Normal, and Low.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Assignee

- **Field API Name:** `KQ_Assignee__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Assignee

### KQ_ComplianceAudit

- **Field API Name:** `KQ_ComplianceAudit__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ComplianceAudit

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ObservationStatementsText

- **Field API Name:** `ObservationStatementsText__c`
- **Data Type:** TEXT
- **Description:** The observation statements for the compliance evidence request.

### Priority

- **Field API Name:** `Priority__c`
- **Data Type:** TEXT
- **Description:** The priority of the compliance evidence request.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of the compliance evidence request such as Draft, Sent to Customer, and Returned.

### Title

- **Field API Name:** `Title__c`
- **Data Type:** TEXT
- **Description:** The detailed description with instructions of the compliance evidence request record.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The type of the evidence request such as inquiry, observation, and configuration.
