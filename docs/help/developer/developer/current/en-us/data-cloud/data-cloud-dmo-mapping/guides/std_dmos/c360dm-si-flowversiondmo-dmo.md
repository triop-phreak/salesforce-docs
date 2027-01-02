---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5910362708bf6a7eac594aa79e0264add366a8b6b8daba4c5101152b63836ba3
title: Flow Version DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-flowversiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-flowversiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a4dce0530135cbedbb9c9b977a771c9665b009068cfdcbee48272337db960da
products:
  - Data 360
---
# Flow Version DMO

## Object Properties

**Object API Name:** `ssot__FlowVersion__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FlowId** has a FOREIGNKEY relationship with the [Flow DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-flowdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ErrorDescriptionText](#errordescriptiontext)
- [ErrorReason](#errorreason)
- [FlowId](#flowid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FlowId](#kq_flowid)
- [KQ_Id](#kq_id)
- [ScheduledStartDateTime](#scheduledstartdatetime)
- [VersionNumber](#versionnumber)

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

### ErrorDescriptionText

- **Field API Name:** `ssot__ErrorDescriptionText__c`
- **Data Type:** TEXT
- **Description:** The text content for the error description of the flow version. Maximum size is 255 characters.

### ErrorReason

- **Field API Name:** `ssot__ErrorReason__c`
- **Data Type:** TEXT
- **Description:** The error reason if the flow ocurrence encountered an error. Valid values are: Internal Error, Deactived User.

### FlowId

- **Field API Name:** `ssot__FlowId__c`
- **Data Type:** TEXT
- **Description:** Metadata about a Flow business process, across versions of the Flow.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FlowVersion record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FlowId

- **Field API Name:** `KQ_FlowId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FlowId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ScheduledStartDateTime

- **Field API Name:** `ssot__ScheduledStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the Flow Version is scheduled to run.

### VersionNumber

- **Field API Name:** `ssot__VersionNumber__c`
- **Data Type:** DOUBLE
- **Description:** A number unique within the Flow ID, that uniquely identifies a version.
