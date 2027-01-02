---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e36aa79fc651c2e4d4d9ae3c4f5ae18714012736f0cde5a0826fa6dfcec4f7cb
title: Flow Element Run DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-flowelementrundmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-flowelementrundmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f13ef7f153d1feaef4b2b4a948d64178c501f92bffd50e538e6b5f8f16f316a0
products:
  - Data 360
---
# Flow Element Run DMO

## Object Properties

**Object API Name:** `ssot__FlowElementRun__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FlowRunId** has a FOREIGNKEY relationship with the [Flow Run DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-flowrundmo-dmo.md) `Id` field.
- **FlowElementId** has a FOREIGNKEY relationship with the [Flow Element DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-flowelementdmo-dmo.md) `Id` field.
- **OutcomeId** has a FOREIGNKEY relationship with the [Flow Element DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-flowelementdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompletedDateTime](#completeddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ErrorDescriptionText](#errordescriptiontext)
- [ErrorReason](#errorreason)
- [FlowElementId](#flowelementid)
- [FlowElementRunStatus](#flowelementrunstatus)
- [FlowRunId](#flowrunid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FlowElementId](#kq_flowelementid)
- [KQ_FlowRunId](#kq_flowrunid)
- [KQ_Id](#kq_id)
- [KQ_OutcomeId](#kq_outcomeid)
- [OutcomeId](#outcomeid)
- [OutcomePathId](#outcomepathid)
- [ScheduledDateTime](#scheduleddatetime)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompletedDateTime

- **Field API Name:** `ssot__CompletedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp at which the Process Step Run completed (whether successful or failed). Once set, no further processing takes place.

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
- **Description:** The text content for the error description of the flow element run. Maximum size is 255 characters.

### ErrorReason

- **Field API Name:** `ssot__ErrorReason__c`
- **Data Type:** TEXT
- **Description:** The error type if the flow ocurrence encountered an error. Valid values include: Internal Error, Deactivated User.

### FlowElementId

- **Field API Name:** `ssot__FlowElementId__c`
- **Data Type:** TEXT
- **Description:** a step of an instance of an Process Flow.

### FlowElementRunStatus

- **Field API Name:** `ssot__FlowElementRunStatus__c`
- **Data Type:** TEXT
- **Description:** Example values of Flow Element Run Status include: Running, Complete, Paused-Error, waiting and executing.

### FlowRunId

- **Field API Name:** `ssot__FlowRunId__c`
- **Data Type:** TEXT
- **Description:** The state of a single flow execution. For example, Joe Smith's Drip Campaign flow execution.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FlowElementRun record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FlowElementId

- **Field API Name:** `KQ_FlowElementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FlowElementId

### KQ_FlowRunId

- **Field API Name:** `KQ_FlowRunId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FlowRunId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OutcomeId

- **Field API Name:** `KQ_OutcomeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OutcomeId

### OutcomeId

- **Field API Name:** `ssot__OutcomeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### OutcomePathId

- **Field API Name:** `ssot__OutcomePathId__c`
- **Data Type:** TEXT
- **Description:** The Flow Element which represents the outcome path within the Flow that relates to either an Experiment, or a Personalization Decision.

### ScheduledDateTime

- **Field API Name:** `ssot__ScheduledDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp at which the Business Process Step Run was scheduled for execution. Actual execution time may be slightly later due to queueing, retries,
