---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72803e37420df3a3390f683ad8c01f1b2ef61703fed962e4fd98cddda7eaa513
title: Billing Arrangement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-billingarrangementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-billingarrangementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2114e61cc7053f0e7885584e3cec5e26b13d87bf891ff427d6da07f58e6f088e
products:
  - Data 360
---
# Billing Arrangement DMO

Represents a billing arrangement record that stores billing configuration, status, ownership, and version details.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BillingArrangement_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Fields

- [BillingArrangementName](#billingarrangementname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [RemBillingPercentageNumber](#rembillingpercentagenumber)
- [ShouldBillRemainderToAccount](#shouldbillremaindertoaccount)
- [Status](#status)
- [VersionNumber](#versionnumber)

### BillingArrangementName

- **Field API Name:** `BillingArrangementName__c`
- **Data Type:** TEXT
- **Description:** Name of the billing arrangement.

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
- **Description:** Primary key of the billing arrangement record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### RemBillingPercentageNumber

- **Field API Name:** `RemBillingPercentageNumber__c`
- **Data Type:** DOUBLE
- **Description:** Percentage of billing amount not assigned to any billing accounts.

### ShouldBillRemainderToAccount

- **Field API Name:** `ShouldBillRemainderToAccount__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether split adjustment goes to the owning account.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Status of the billing arrangement.

### VersionNumber

- **Field API Name:** `VersionNumber__c`
- **Data Type:** TEXT
- **Description:** Current version of the billing arrangement record.
