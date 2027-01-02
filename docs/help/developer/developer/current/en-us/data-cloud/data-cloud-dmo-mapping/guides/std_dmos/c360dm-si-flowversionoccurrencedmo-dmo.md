---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 042900f25642f65d7d8ef6443618dae0d947e6f7c40b84b9f04b22691ffd72df
title: Flow Version Occurrence DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-flowversionoccurrencedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-flowversionoccurrencedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c708bbc97713d784f708d0a88098d14cf168894b17591cc07dfc96cb390f4e2f
products:
  - Data 360
---
# Flow Version Occurrence DMO

## Object Properties

**Object API Name:** `ssot__FlowVersionOccurrence__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FlowVersionId** has a FOREIGNKEY relationship with the [Flow Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-flowversiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDateTime](#enddatetime)
- [ErrorDescriptionText](#errordescriptiontext)
- [ErrorReason](#errorreason)
- [FlowVersionId](#flowversionid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ScheduleDateTime](#scheduledatetime)
- [StartDateTime](#startdatetime)
- [Status](#status)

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
- **Description:** Description of the Flow Version Occurrence.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time that the instance of the scheduled or triggered flow was completed.

### ErrorDescriptionText

- **Field API Name:** `ssot__ErrorDescriptionText__c`
- **Data Type:** TEXT
- **Description:** The text content for the error description of the flow version occurrence. Maximum size is 255 characters.

### ErrorReason

- **Field API Name:** `ssot__ErrorReason__c`
- **Data Type:** TEXT
- **Description:** The error reason if the flow ocurrence encountered an error. Valid values are: Internal Error, Deactived User.

### FlowVersionId

- **Field API Name:** `ssot__FlowVersionId__c`
- **Data Type:** TEXT
- **Description:** The ID of the flow version associated with the scheduled or triggered flow.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FlowVersionOccurrence record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Flow Version Occurrence.

### ScheduleDateTime

- **Field API Name:** `ssot__ScheduleDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time that the instance of the scheduled flow was scheduled to start.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time that the instance of the scheduled or triggered flow started.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The flow progress status of the instance of the scheduled or triggered flow.  Valid values are:  Preparing Data, In Progress, Finishing, Completed, Canceled, Error.
