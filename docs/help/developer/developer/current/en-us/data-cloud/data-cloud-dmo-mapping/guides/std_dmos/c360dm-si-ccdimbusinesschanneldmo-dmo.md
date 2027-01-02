---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e4c1147fac24a767bda2c8c37cad32c6d5a8db3d84446ee63eced85cb826b37
title: Cc Dim Business Channel DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccdimbusinesschanneldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimbusinesschanneldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfc9baae8411e0707aa8ad66943b8f6f080d85971ca400c999520f4330527df6
products:
  - Data 360
---
# Cc Dim Business Channel DMO

This DMO categorizes different business channels.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcDimBusinessChannel_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [BusinessType](#businesstype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LastUpdatedDateTime](#lastupdateddatetime)
- [OrderChannel](#orderchannel)

### BusinessType

- **Field API Name:** `BusinessType__c`
- **Data Type:** TEXT
- **Description:** Type of business (for example, "B2C", "B2B").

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
- **Data Type:** DOUBLE
- **Description:** Unique identifier for a business channel.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastUpdatedDateTime

- **Field API Name:** `LastUpdatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the business channel record was last updated.

### OrderChannel

- **Field API Name:** `OrderChannel__c`
- **Data Type:** TEXT
- **Description:** Channel through which an order was placed (for example, "Storefront", "Customer Service Center").
