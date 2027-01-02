---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b71fbfa7c6d71a4f92fb1673bfb743a2f47906cc63852fe8db0460e2c5a75615
title: Cc Aggr Include Controller Rqst DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccaggrincludecontrollerrqstdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccaggrincludecontrollerrqstdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0eacddc1f5ba8bd7eba37828ae94595c39eee693e1a7e5e7ddf8f9a8f823918a
products:
  - Data 360
---
# Cc Aggr Include Controller Rqst DMO

This DMO aggregates include controller/pipeline request metrics by site, controller, main controller, cache behavior, and status code.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcAggrIncludeControllerRqst_std__dlm`  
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
- [MainControllerName](#maincontrollername)
- [NumberOfRequests](#numberofrequests)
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
- **Description:** Name of the include pipeline/controller.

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

### MainControllerName

- **Field API Name:** `MainControllerName__c`
- **Data Type:** TEXT
- **Description:** Name of the main pipeline/controller.

### NumberOfRequests

- **Field API Name:** `NumberOfRequests__c`
- **Data Type:** DOUBLE
- **Description:** Total number of requests.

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
