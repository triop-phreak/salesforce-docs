---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcf3c01b744c2deafec896c7a957d468498471a0f0a4eefd105367de78dd6aad
title: Rebate Payment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-rebatepaymentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebatepaymentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 860f5ab717f715289b7ecf38b6ec6dd4bd43ed2ff3cb91d613a00fc3b79e9a0c
products:
  - Data 360
---
# Rebate Payment DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RebatePayment_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Fields

- [Amount](#amount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [PaymentDate](#paymentdate)
- [PaymentName](#paymentname)
- [Status](#status)

### Amount

- **Field API Name:** `Amount__c`
- **Data Type:** CURRENCY
- **Description:** Amount to be paid out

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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PaymentDate

- **Field API Name:** `PaymentDate__c`
- **Data Type:** DATEONLY
- **Description:** Date when payment is issued

### PaymentName

- **Field API Name:** `PaymentName__c`
- **Data Type:** TEXT
- **Description:** Name of the Payment

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Status of payout
