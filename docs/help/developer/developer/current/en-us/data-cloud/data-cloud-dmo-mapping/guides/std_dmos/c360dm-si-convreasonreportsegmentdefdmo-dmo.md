---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ece4bdaa93f0ed74a21338f72f4c6b4ca68e09df8774a37dac4d6a875e776eb
title: Conv Reason Report Segment Def DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-convreasonreportsegmentdefdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-convreasonreportsegmentdefdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5842a2c8ddfa4aa0cd0b9df927d35f4c0da2a90a73fe8b57bfc5c8f8a8a11c92
products:
  - Data 360
---
# Conv Reason Report Segment Def DMO

## Object Properties

**Object API Name:** `ssot__ConvReasonReportSegmentDef__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConvReasonReportDefinitionID](#convreasonreportdefinitionid)
- [ConvRsnRptSegmentTypeID](#convrsnrptsegmenttypeid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [SegmentObjectName](#segmentobjectname)
- [TargetObjectName](#targetobjectname)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConvReasonReportDefinitionID

- **Field API Name:** `ssot__ConvReasonReportDefinitionID__c`
- **Data Type:** TEXT
- **Description:** A conversation mining report that contains overview of conversational data shape and groups of conversation reasons and excerpts.

### ConvRsnRptSegmentTypeID

- **Field API Name:** `ssot__ConvRsnRptSegmentTypeID__c`
- **Data Type:** TEXT
- **Description:** Values: Cross-Object Filer or Single-Object Filter.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ConvReasonReportSegmentDef record. Maximum size is 15 characters.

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
- **Description:** Name of the report segment.

### SegmentObjectName

- **Field API Name:** `ssot__SegmentObjectName__c`
- **Data Type:** TEXT
- **Description:** The object used for segmenting, for example EmailMessage, or Case.

### TargetObjectName

- **Field API Name:** `ssot__TargetObjectName__c`
- **Data Type:** TEXT
- **Description:** The source object on which the segmentation is applied from, such as  EmailMessage.
