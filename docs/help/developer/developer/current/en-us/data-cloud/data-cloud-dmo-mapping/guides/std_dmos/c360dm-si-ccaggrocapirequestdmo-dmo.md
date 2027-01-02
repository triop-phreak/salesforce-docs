---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8417922e3ed34d923fcaf51f9793ebe85607928b34646e83bde066dbae3e5b4f
title: Cc Aggr Ocapi Request DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccaggrocapirequestdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccaggrocapirequestdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cc99b2a25b3c5ce8505497d941f1687fbb5ddad79d8f415bbb2415004e2e8b7
products:
  - Data 360
---
# Cc Aggr Ocapi Request DMO

This DMO aggregates OCAPI request metrics by site, API name, resource, version, client, status code, and method.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcAggrOcapiRequest_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** SiteId  

## Relationships

- **SiteId** has a FOREIGNKEY relationship with the [Cc Dim Site DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimsitedmo-dmo.md) `Id` field.


## Fields

- [ApiName](#apiname)
- [ApiResource](#apiresource)
- [ApiVersion](#apiversion)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClientId](#clientid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_SiteId](#kq_siteid)
- [Method](#method)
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

### ApiName

- **Field API Name:** `ApiName__c`
- **Data Type:** TEXT
- **Description:** Name of the OCAPI API.

### ApiResource

- **Field API Name:** `ApiResource__c`
- **Data Type:** TEXT
- **Description:** Specific OCAPI resource accessed.

### ApiVersion

- **Field API Name:** `ApiVersion__c`
- **Data Type:** TEXT
- **Description:** Version of the OCAPI API.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClientId

- **Field API Name:** `ClientId__c`
- **Data Type:** TEXT
- **Description:** Client identifier making the request.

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

### Method

- **Field API Name:** `Method__c`
- **Data Type:** TEXT
- **Description:** HTTP method used (e.g., GET, POST).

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
