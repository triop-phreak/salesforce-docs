---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59a99d04f2eadb94911bc4249915ee2a8d8bc4f52c85c1ed0631cf0c8128ae39
title: Managed Event Session DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-managedeventsessiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventsessiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c18164466b234609a870c8b3f7f9c5ddc08fc8b575341bcd43078dba301d9fbc
products:
  - Data 360
---
# Managed Event Session DMO

## Object Properties

**Object API Name:** `ssot__ManagedEventSession__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LocationId](#locationid)
- [ManagedEventId](#managedeventid)
- [ManagedSessionNumber](#managedsessionnumber)
- [Name](#name)
- [SessionMode](#sessionmode)
- [SessionStatus](#sessionstatus)
- [StartDateTime](#startdatetime)
- [TopicAssignmentId](#topicassignmentid)
- [UniqueSessionNumber](#uniquesessionnumber)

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
- **Description:** Description of this record.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the end date time.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ManagedEventId

- **Field API Name:** `ssot__ManagedEventId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ManagedSessionNumber

- **Field API Name:** `ssot__ManagedSessionNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the managed session number.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### SessionMode

- **Field API Name:** `ssot__SessionMode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the session mode.

### SessionStatus

- **Field API Name:** `ssot__SessionStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the session status.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the start date time.

### TopicAssignmentId

- **Field API Name:** `ssot__TopicAssignmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### UniqueSessionNumber

- **Field API Name:** `ssot__UniqueSessionNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the unique session number. Do not include currency symbols or commas.
