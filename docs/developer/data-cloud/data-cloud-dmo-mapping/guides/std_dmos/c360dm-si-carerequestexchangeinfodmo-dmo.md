---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 195eeab6bea506e5bd1b63459ca557adbf804d0bb6786f01fe4d39b64574c5c8
title: Care Request Exchange Info DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-carerequestexchangeinfodmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carerequestexchangeinfodmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf36a759053b149b933ad0a5534a694be73b3011a8e197eabe58dec9dde80007
products:
  - Data 360
---
# Care Request Exchange Info DMO

Represents exchange information for a care request including mode and target details.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CareRequestExchangeInfo_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CareRequestId** has a FOREIGNKEY relationship with the [Care Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carerequestdmo-dmo.md) `Id` field.


## Fields

- [CareRequestExchangeInfoName](#carerequestexchangeinfoname)
- [CareRequestId](#carerequestid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExchangeModeText](#exchangemodetext)
- [ExchangeTargetType](#exchangetargettype)
- [ExchangeType](#exchangetype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CareRequestId](#kq_carerequestid)
- [KQ_Id](#kq_id)
- [RequestDateTime](#requestdatetime)
- [ResponseDateTime](#responsedatetime)
- [ResponseStatusCode](#responsestatuscode)

### CareRequestExchangeInfoName

- **Field API Name:** `CareRequestExchangeInfoName__c`
- **Data Type:** TEXT
- **Description:** The name of the care request exchange information record.

### CareRequestId

- **Field API Name:** `CareRequestId__c`
- **Data Type:** TEXT
- **Description:** The care request that the exchange details are captured for.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExchangeModeText

- **Field API Name:** `ExchangeModeText__c`
- **Data Type:** TEXT
- **Description:** The mode of exchange. For example, X12 is the standard mode of exchange between an intermediary and a payer.

### ExchangeTargetType

- **Field API Name:** `ExchangeTargetType__c`
- **Data Type:** TEXT
- **Description:** The target of the care request exchange.

### ExchangeType

- **Field API Name:** `ExchangeType__c`
- **Data Type:** TEXT
- **Description:** The type of care request exchange such as a query or an update.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CareRequestId

- **Field API Name:** `KQ_CareRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareRequestId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### RequestDateTime

- **Field API Name:** `RequestDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the request was sent or received.

### ResponseDateTime

- **Field API Name:** `ResponseDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the response to the request was sent or received.

### ResponseStatusCode

- **Field API Name:** `ResponseStatusCode__c`
- **Data Type:** DOUBLE
- **Description:** The status code of the response.
