---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1fe9ad2bb33b7a89301ccadd5c811e3614ef9a0c685630795bcb86ac89934c5
title: Sfdc Report Event Log DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-sfdcreporteventlogdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-sfdcreporteventlogdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4802893061c4fb22b4b8b57cb3d4cfa4cb01631adbdee521fdb40a4e390ef0a
products:
  - Data 360
---
# Sfdc Report Event Log DMO

Report Event Log Data Model Object

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SfdcReportEventLog_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** RequestIdentifier  

## Fields

- [AverageRowSize](#averagerowsize)
- [BucketCount](#bucketcount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClientIp](#clientip)
- [ColumnCount](#columncount)
- [CpuTime](#cputime)
- [DatabaseBlocks](#databaseblocks)
- [DatabaseCpuTime](#databasecputime)
- [DatabaseTotalTime](#databasetotaltime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DisplayType](#displaytype)
- [ExceptionFilterCount](#exceptionfiltercount)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_RequestIdentifier](#kq_requestidentifier)
- [LoginKey](#loginkey)
- [ObjectName](#objectname)
- [Origin](#origin)
- [RenderingType](#renderingtype)
- [ReportIdentifier](#reportidentifier)
- [RequestIdentifier](#requestidentifier)
- [RequestStatus](#requeststatus)
- [RowCount](#rowcount)
- [RunTime](#runtime)
- [SessionKey](#sessionkey)
- [SortOrder](#sortorder)
- [Timestamp](#timestamp)
- [Uri](#uri)
- [UserIdentifier](#useridentifier)
- [UserType](#usertype)

### AverageRowSize

- **Field API Name:** `AverageRowSize__c`
- **Data Type:** DOUBLE
- **Description:** Average size of a row in the report

### BucketCount

- **Field API Name:** `BucketCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of buckets

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClientIp

- **Field API Name:** `ClientIp__c`
- **Data Type:** TEXT
- **Description:** IP address of the client employing salesforce.com services

### ColumnCount

- **Field API Name:** `ColumnCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of columns in the report

### CpuTime

- **Field API Name:** `CpuTime__c`
- **Data Type:** DOUBLE
- **Description:** Amount of cpu cycles used by the request

### DatabaseBlocks

- **Field API Name:** `DatabaseBlocks__c`
- **Data Type:** DOUBLE
- **Description:** Number of buffer gets in oracle

### DatabaseCpuTime

- **Field API Name:** `DatabaseCpuTime__c`
- **Data Type:** DOUBLE
- **Description:** Number of milliseconds spent in oracle cpu

### DatabaseTotalTime

- **Field API Name:** `DatabaseTotalTime__c`
- **Data Type:** DOUBLE
- **Description:** Total time spent in OracleJdbc calls; counts Jdbc driver + Network + Oracle time for execs, fetches and get-connection.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DisplayType

- **Field API Name:** `DisplayType__c`
- **Data Type:** TEXT
- **Description:** Report display type. D/S/H for Dashboard/Show Details/Hide Details run mode

### ExceptionFilterCount

- **Field API Name:** `ExceptionFilterCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of exception filters in the report

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_RequestIdentifier

- **Field API Name:** `KQ_RequestIdentifier__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RequestIdentifier

### LoginKey

- **Field API Name:** `LoginKey__c`
- **Data Type:** TEXT
- **Description:** The hash of the login id to allow click tracking across multiple transactions from login to action

### ObjectName

- **Field API Name:** `ObjectName__c`
- **Data Type:** TEXT
- **Description:** Entity name being used, custom reports only

### Origin

- **Field API Name:** `Origin__c`
- **Data Type:** TEXT
- **Description:** The context in which the report execution occurred. Values are defined in the ReportExecutionOrigin enum.

### RenderingType

- **Field API Name:** `RenderingType__c`
- **Data Type:** TEXT
- **Description:** Report rendering type. W/E/P/X/C/J/D for Web/Email/Printable/Excel/Csv/Json/Dummy data

### ReportIdentifier

- **Field API Name:** `ReportIdentifier__c`
- **Data Type:** TEXT
- **Description:** report id if any (saved reports)

### RequestIdentifier

- **Field API Name:** `RequestIdentifier__c`
- **Data Type:** TEXT
- **Description:** Globally unique id for a given request

### RequestStatus

- **Field API Name:** `RequestStatus__c`
- **Data Type:** TEXT
- **Description:** Status of the request for a page view or user interface action. Success - S, Failure - F, Uninitialized - U The code hasn't been updated

### RowCount

- **Field API Name:** `RowCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of rows returned for the report

### RunTime

- **Field API Name:** `RunTime__c`
- **Data Type:** DOUBLE
- **Description:** Amount of time the request took, as measured by SFDC code

### SessionKey

- **Field API Name:** `SessionKey__c`
- **Data Type:** TEXT
- **Description:** The hash of the sid to allow click tracking across multiple transactions after login to action.

### SortOrder

- **Field API Name:** `SortOrder__c`
- **Data Type:** TEXT
- **Description:** Sort column and sort order used in the report run

### Timestamp

- **Field API Name:** `Timestamp__c`
- **Data Type:** DATETIME
- **Description:** Timestamp at which the log event was generated.

### Uri

- **Field API Name:** `Uri__c`
- **Data Type:** TEXT
- **Description:** URI of the page receiving the request

### UserIdentifier

- **Field API Name:** `UserIdentifier__c`
- **Data Type:** TEXT
- **Description:** ID of the user employing salesforce.com services, whether through the user interface or API

### UserType

- **Field API Name:** `UserType__c`
- **Data Type:** TEXT
- **Description:** Type of the user employing salesforce.com services, whether through the user interface or API
