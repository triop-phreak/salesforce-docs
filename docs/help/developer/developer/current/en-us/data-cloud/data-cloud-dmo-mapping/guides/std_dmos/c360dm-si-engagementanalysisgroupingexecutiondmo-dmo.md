---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4534c8d452db4353063d3651a6bac4d0820af7a2d768f032754a9d274497c806
title: Engagement Analysis Grouping Execution DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-engagementanalysisgroupingexecutiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementanalysisgroupingexecutiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1952d5a434f3c293406b332043c2da454193866e8cb2bff77d50673bb7b8ad0
products:
  - Data 360
---
# Engagement Analysis Grouping Execution DMO

## Object Properties

**Object API Name:** `ssot__EngagementAnalysisGroupingExecution__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AlgorithmParamsText](#algorithmparamstext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GroupingAlgorithmDescription](#groupingalgorithmdescription)
- [Id](#id)
- [InsightRecordCount](#insightrecordcount)
- [InsightsGroupBatchId](#insightsgroupbatchid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LastModifiedDate](#lastmodifieddate)
- [NumberOfGroupsCreatedCount](#numberofgroupscreatedcount)
- [NumberOfGroupsProcessedCount](#numberofgroupsprocessedcount)
- [QualityMetricsText](#qualitymetricstext)
- [Status](#status)
- [VersionNumber](#versionnumber)

### AlgorithmParamsText

- **Field API Name:** `ssot__AlgorithmParamsText__c`
- **Data Type:** TEXT
- **Description:** The text content for the algorithm params of the engagement analysis grouping execution. Maximum size is 255 characters.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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

### GroupingAlgorithmDescription

- **Field API Name:** `ssot__GroupingAlgorithmDescription__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the grouping algorithm description.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this EngagementAnalysisGroupingExecution record. Maximum size is 15 characters.

### InsightRecordCount

- **Field API Name:** `ssot__InsightRecordCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of insight records for the engagement analysis grouping execution.

### InsightsGroupBatchId

- **Field API Name:** `ssot__InsightsGroupBatchId__c`
- **Data Type:** TEXT
- **Description:** unique identifier for the running of a background process.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### NumberOfGroupsCreatedCount

- **Field API Name:** `ssot__NumberOfGroupsCreatedCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of number of groups createds for the engagement analysis grouping execution.

### NumberOfGroupsProcessedCount

- **Field API Name:** `ssot__NumberOfGroupsProcessedCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of number of groups processeds for the engagement analysis grouping execution.

### QualityMetricsText

- **Field API Name:** `ssot__QualityMetricsText__c`
- **Data Type:** TEXT
- **Description:** The text content for the quality metrics of the engagement analysis grouping execution. Maximum size is 255 characters.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the engagement analysis grouping execution. Maximum size is 15 characters.

### VersionNumber

- **Field API Name:** `ssot__VersionNumber__c`
- **Data Type:** DOUBLE
- **Description:** The version number of the engagement analysis grouping execution.
