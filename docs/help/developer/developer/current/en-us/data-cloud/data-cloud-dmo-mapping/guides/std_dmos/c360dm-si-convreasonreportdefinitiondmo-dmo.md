---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: decd0102cd806fc4978661450d6893ab34426e592d852b9e62c193386c2071a2
title: Conversation Reason Report Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-convreasonreportdefinitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-convreasonreportdefinitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3adb7dc86689afe925be10b0a1c896b0197fcfa8c11b52da8c8f0709d0968842
products:
  - Data 360
---
# Conversation Reason Report Definition DMO

## Object Properties

**Object API Name:** `ssot__ConvReasonReportDefinition__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConvReasonRptStatus](#convreasonrptstatus)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [PipelineRunId](#pipelinerunid)
- [RecurringEventFrequencyUOM](#recurringeventfrequencyuom)
- [StartDateTime](#startdatetime)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConvReasonRptStatus

- **Field API Name:** `ssot__ConvReasonRptStatus__c`
- **Data Type:** TEXT
- **Description:** Indicates the status of the report. Example values: New, Completed, Training, Error.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The end date selected by user for the report.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ConvReasonReportDefinition record. Maximum size is 15 characters.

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
- **Description:** The primary name or label for this ConvReasonReportDefinition record. Maximum size is 255 characters.

### PipelineRunId

- **Field API Name:** `ssot__PipelineRunId__c`
- **Data Type:** TEXT
- **Description:** The ML pipeline run identifier to track the ML pipeline for the report.

### RecurringEventFrequencyUOM

- **Field API Name:** `ssot__RecurringEventFrequencyUOM__c`
- **Data Type:** TEXT
- **Description:** The interval for recurrences of the event. Values are Secondly, Minutely, Hourly, Daily, Weekly, Monthly, Yearly and No Refresh.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start date selected by user for the report.
