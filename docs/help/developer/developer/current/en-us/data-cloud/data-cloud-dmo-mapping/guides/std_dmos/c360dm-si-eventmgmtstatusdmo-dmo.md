---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e862b1b72b46db8ea76e40e5af355d816e4fd8f80f113e42948136ad51b729f3
title: Event Mgmt Status DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-eventmgmtstatusdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-eventmgmtstatusdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cc394971b52e364159b85c101ce04f9f40a3a2ff87ee479d5efec51b5ee44a0
products:
  - Data 360
---
# Event Mgmt Status DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EventMgmtStatus_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsApprovalRequired](#isapprovalrequired)
- [KQ_Id](#kq_id)
- [StatusCategory](#statuscategory)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Id of the DMO

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsApprovalRequired

- **Field API Name:** `IsApprovalRequired__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether records in this status require an approval process before progressing to the next status.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### StatusCategory

- **Field API Name:** `StatusCategory__c`
- **Data Type:** TEXT
- **Description:** Categorizes the status into a predefined static enum group to help drive workflow behavior and UI logic.
