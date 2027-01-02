---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac11f1b07f3146950bd877ee88216c2eb6a2fe55b78a27ec04646c1c01aa014c
title: Cc Aggr Controller Request DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccaggrcontrollerrequestdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccaggrcontrollerrequestdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b3975a1914a42f65f8c1facbfbd48ffa7124d116f7bc23aa7b1ade807d519d7
products:
  - Data 360
---
# Cc Aggr Controller Request DMO

This DMO aggregates controller/pipeline request metrics by site, controller, cache behavior, and status code.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcAggrControllerRequest_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** SiteId  

## Relationships

- **SiteId** has a FOREIGNKEY relationship with the [Cc Dim Site DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimsitedmo-dmo.md) `Id` field.


## Fields

- [CacheBehavior](#cachebehavior)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ControllerName](#controllername)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_SiteId](#kq_siteid)
- [NumberOfRequests](#numberofrequests)
- [NumberOfRequestsBucket1](#numberofrequestsbucket1)
- [NumberOfRequestsBucket10](#numberofrequestsbucket10)
- [NumberOfRequestsBucket11](#numberofrequestsbucket11)
- [NumberOfRequestsBucket2](#numberofrequestsbucket2)
- [NumberOfRequestsBucket3](#numberofrequestsbucket3)
- [NumberOfRequestsBucket4](#numberofrequestsbucket4)
- [NumberOfRequestsBucket5](#numberofrequestsbucket5)
- [NumberOfRequestsBucket6](#numberofrequestsbucket6)
- [NumberOfRequestsBucket7](#numberofrequestsbucket7)
- [NumberOfRequestsBucket8](#numberofrequestsbucket8)
- [NumberOfRequestsBucket9](#numberofrequestsbucket9)
- [RequestDate](#requestdate)
- [ResponseTime](#responsetime)
- [SiteId](#siteid)
- [StatusCode](#statuscode)

### CacheBehavior

- **Field API Name:** `CacheBehavior__c`
- **Data Type:** TEXT
- **Description:** Cache behavior of the request.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ControllerName

- **Field API Name:** `ControllerName__c`
- **Data Type:** TEXT
- **Description:** Name of the pipeline/controller.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_SiteId

- **Field API Name:** `KQ_SiteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SiteId

### NumberOfRequests

- **Field API Name:** `NumberOfRequests__c`
- **Data Type:** DOUBLE
- **Description:** Total number of requests.

### NumberOfRequestsBucket1

- **Field API Name:** `NumberOfRequestsBucket1__c`
- **Data Type:** DOUBLE
- **Description:** Number of requests in response time bucket 1.

### NumberOfRequestsBucket10

- **Field API Name:** `NumberOfRequestsBucket10__c`
- **Data Type:** DOUBLE
- **Description:** Number of requests in response time bucket 10.

### NumberOfRequestsBucket11

- **Field API Name:** `NumberOfRequestsBucket11__c`
- **Data Type:** DOUBLE
- **Description:** Number of requests in response time bucket 11.

### NumberOfRequestsBucket2

- **Field API Name:** `NumberOfRequestsBucket2__c`
- **Data Type:** DOUBLE
- **Description:** Number of requests in response time bucket 2.

### NumberOfRequestsBucket3

- **Field API Name:** `NumberOfRequestsBucket3__c`
- **Data Type:** DOUBLE
- **Description:** Number of requests in response time bucket 3.

### NumberOfRequestsBucket4

- **Field API Name:** `NumberOfRequestsBucket4__c`
- **Data Type:** DOUBLE
- **Description:** Number of requests in response time bucket 4.

### NumberOfRequestsBucket5

- **Field API Name:** `NumberOfRequestsBucket5__c`
- **Data Type:** DOUBLE
- **Description:** Number of requests in response time bucket 5.

### NumberOfRequestsBucket6

- **Field API Name:** `NumberOfRequestsBucket6__c`
- **Data Type:** DOUBLE
- **Description:** Number of requests in response time bucket 6.

### NumberOfRequestsBucket7

- **Field API Name:** `NumberOfRequestsBucket7__c`
- **Data Type:** DOUBLE
- **Description:** Number of requests in response time bucket 7.

### NumberOfRequestsBucket8

- **Field API Name:** `NumberOfRequestsBucket8__c`
- **Data Type:** DOUBLE
- **Description:** Number of requests in response time bucket 8.

### NumberOfRequestsBucket9

- **Field API Name:** `NumberOfRequestsBucket9__c`
- **Data Type:** DOUBLE
- **Description:** Number of requests in response time bucket 9.

### RequestDate

- **Field API Name:** `RequestDate__c`
- **Data Type:** DATETIME
- **Description:** Datetime of the request.

### ResponseTime

- **Field API Name:** `ResponseTime__c`
- **Data Type:** DOUBLE
- **Description:** Average response time for the requests.

### SiteId

- **Field API Name:** `SiteId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_site.

### StatusCode

- **Field API Name:** `StatusCode__c`
- **Data Type:** DOUBLE
- **Description:** HTTP status code of the response.
