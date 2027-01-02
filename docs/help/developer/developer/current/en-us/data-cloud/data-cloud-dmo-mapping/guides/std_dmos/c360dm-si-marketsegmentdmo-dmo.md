---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4bbebb1270402c6d25afe6e52e5dce982ce1ae4200e1b40d8d7558bebe4383c2
title: Market Segment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-marketsegmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketsegmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98bfd1b660a34d1940a92936489d12827f46d892229654dfa8f7c2adff6d68c7
products:
  - Data 360
---
# Market Segment DMO

## Object Properties

**Object API Name:** `ssot__MarketSegment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataExportFreqUOM](#dataexportfrequom)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DeveloperName](#developername)
- [ExcludeCriteriaText](#excludecriteriatext)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [IncludeCriteriaText](#includecriteriatext)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LastModifiedDate](#lastmodifieddate)
- [LastRefreshedDate](#lastrefresheddate)
- [LastSegmentExcludedCount](#lastsegmentexcludedcount)
- [LastSegmentMemberCount](#lastsegmentmembercount)
- [LastSegmentRemainderCount](#lastsegmentremaindercount)
- [LastStatusDate](#laststatusdate)
- [LastStatusErrorMessageText](#laststatuserrormessagetext)
- [MarketSegmentNumber](#marketsegmentnumber)
- [MktSegPubStatus](#mktsegpubstatus)
- [Name](#name)
- [NextRefreshDate](#nextrefreshdate)
- [SegmentOriginName](#segmentoriginname)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataExportFreqUOM

- **Field API Name:** `ssot__DataExportFreqUOM__c`
- **Data Type:** TEXT
- **Description:** Defines the time units that the values of Data Refresh Frequency signifiy, for example hours, minutes or days.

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
- **Description:** Description of a Market Segment.

### DeveloperName

- **Field API Name:** `ssot__DeveloperName__c`
- **Data Type:** TEXT
- **Description:** The API name for the market segment.

### ExcludeCriteriaText

- **Field API Name:** `ssot__ExcludeCriteriaText__c`
- **Data Type:** TEXT
- **Description:** The display version of the exclude criteria.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this MarketSegment record. Maximum size is 36 characters.

### IncludeCriteriaText

- **Field API Name:** `ssot__IncludeCriteriaText__c`
- **Data Type:** TEXT
- **Description:** The internal representation of the criteria which includes members in this segment.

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
- **Description:** The date and time of the last modification to this record.

### LastRefreshedDate

- **Field API Name:** `ssot__LastRefreshedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this Market Segment was last refreshed before it was published to all Activation Partners.

### LastSegmentExcludedCount

- **Field API Name:** `ssot__LastSegmentExcludedCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of members excluded from last time segment was refreshed.

### LastSegmentMemberCount

- **Field API Name:** `ssot__LastSegmentMemberCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of members in the latest refreshed segment.

### LastSegmentRemainderCount

- **Field API Name:** `ssot__LastSegmentRemainderCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of members from the total population that did not match either inclusion or exclusion criteria (Total Population at time of refresh = Member Count + Excluded Count + Remainder Count).

### LastStatusDate

- **Field API Name:** `ssot__LastStatusDate__c`
- **Data Type:** DATETIME
- **Description:** Last date and time the Segment's status was changed.

### LastStatusErrorMessageText

- **Field API Name:** `ssot__LastStatusErrorMessageText__c`
- **Data Type:** TEXT
- **Description:** An error message to be displayed if there was issue refreshing the segment.

### MarketSegmentNumber

- **Field API Name:** `ssot__MarketSegmentNumber__c`
- **Data Type:** TEXT
- **Description:** A user-facing ID that's  not automatically set using auto-number.

### MktSegPubStatus

- **Field API Name:** `ssot__MktSegPubStatus__c`
- **Data Type:** TEXT
- **Description:** The status of a Market Segment in terms of publishing its membership.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Display name of a Market Segment.

### NextRefreshDate

- **Field API Name:** `ssot__NextRefreshDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this Market Segment is refreshed.

### SegmentOriginName

- **Field API Name:** `ssot__SegmentOriginName__c`
- **Data Type:** TEXT
- **Description:** The name of the origin of the market segment. Example : Salesforce, Meta, Google, Tiktok.
