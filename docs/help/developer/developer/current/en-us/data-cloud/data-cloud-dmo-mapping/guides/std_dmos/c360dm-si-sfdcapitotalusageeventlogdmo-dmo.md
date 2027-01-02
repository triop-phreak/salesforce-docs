---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3d6777e826c2dfd2a9d08bc1501ce8861865b9ef3937b66f56a0df1068e59d7
title: Sfdc Api Total Usage Event Log DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-sfdcapitotalusageeventlogdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-sfdcapitotalusageeventlogdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dae9bf34a67a1b8c98ef677605fc11a11a66ae6396c9a5cb2a7e04475da93892
products:
  - Data 360
---
# Sfdc Api Total Usage Event Log DMO

API Total Usage Event Log Data Model Object

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SfdcApiTotalUsageEventLog_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** RequestIdentifier  

## Fields

- [ApiFamily](#apifamily)
- [ApiResource](#apiresource)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClientIp](#clientip)
- [ClientName](#clientname)
- [ConnectedAppIdentifier](#connectedappidentifier)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [HttpMethod](#httpmethod)
- [InternalOrganizationId](#internalorganizationid)
- [IsApiLimitCounted](#isapilimitcounted)
- [KQ_RequestIdentifier](#kq_requestidentifier)
- [ObjectName](#objectname)
- [RequestIdentifier](#requestidentifier)
- [StatusCode](#statuscode)
- [Timestamp](#timestamp)
- [UserIdentifier](#useridentifier)

### ApiFamily

- **Field API Name:** `ApiFamily__c`
- **Data Type:** TEXT
- **Description:** The API family. For example REST SOAP or Bulk.

### ApiResource

- **Field API Name:** `ApiResource__c`
- **Data Type:** TEXT
- **Description:** The API method or resource. For example describeSObjects for SOAP.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClientIp

- **Field API Name:** `ClientIp__c`
- **Data Type:** TEXT
- **Description:** The IP address of the client that's using Salesforce services.

### ClientName

- **Field API Name:** `ClientName__c`
- **Data Type:** TEXT
- **Description:** The name of the client making the API request.

### ConnectedAppIdentifier

- **Field API Name:** `ConnectedAppIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of the connected app making the API request.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HttpMethod

- **Field API Name:** `HttpMethod__c`
- **Data Type:** TEXT
- **Description:** The HTTP method. For example GET.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsApiLimitCounted

- **Field API Name:** `IsApiLimitCounted__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the request counted against the API limit (true) or not (false).

### KQ_RequestIdentifier

- **Field API Name:** `KQ_RequestIdentifier__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RequestIdentifier

### ObjectName

- **Field API Name:** `ObjectName__c`
- **Data Type:** TEXT
- **Description:** The name of the object accessed by the API request.

### RequestIdentifier

- **Field API Name:** `RequestIdentifier__c`
- **Data Type:** TEXT
- **Description:** The unique ID of a single transaction.

### StatusCode

- **Field API Name:** `StatusCode__c`
- **Data Type:** DOUBLE
- **Description:** The HTTP response status code for the request.

### Timestamp

- **Field API Name:** `Timestamp__c`
- **Data Type:** DATETIME
- **Description:** The access time of Salesforce services in GMT.

### UserIdentifier

- **Field API Name:** `UserIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of the user who's using Salesforce services through the UI or the API.
