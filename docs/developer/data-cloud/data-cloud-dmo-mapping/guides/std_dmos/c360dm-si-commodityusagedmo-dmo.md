---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca76cc99141eabbc8045ce4506035166e8bcb35676ae00ec65ccbb4944b2e6fa
title: Commodity Usage DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-commodityusagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-commodityusagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c01b0c52e5658b07d657544dc9f28a23a0f1d0b95a6c93f931c219649fbe32a3
products:
  - Data 360
---
# Commodity Usage DMO

## Object Properties

**Object API Name:** `ssot__CommodityUsage__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ConsumptionQuantityUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.


## Fields

- [AssetId](#assetid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConsumptionQuantity](#consumptionquantity)
- [ConsumptionQuantityUOMId](#consumptionquantityuomid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssetId](#kq_assetid)
- [KQ_ConsumptionQuantityUOMId](#kq_consumptionquantityuomid)
- [KQ_Id](#kq_id)
- [MeterExternalId](#meterexternalid)
- [RegisterExternalId](#registerexternalid)
- [ServicePointExternalId](#servicepointexternalid)
- [StartDateTime](#startdatetime)
- [TimeOfUse](#timeofuse)

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Asset record. Maximum size is 15 characters.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConsumptionQuantity

- **Field API Name:** `ssot__ConsumptionQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Quantity of Resource/commodity (electricity/gas/water) consumed between the start and end date time.

### ConsumptionQuantityUOMId

- **Field API Name:** `ssot__ConsumptionQuantityUOMId__c`
- **Data Type:** TEXT
- **Description:** Unit of Measure corresponding to the consumption quantity.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** End Date time until which the consumptionis calculated.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CommodityUsage record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssetId

- **Field API Name:** `KQ_AssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetId

### KQ_ConsumptionQuantityUOMId

- **Field API Name:** `KQ_ConsumptionQuantityUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConsumptionQuantityUOMId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MeterExternalId

- **Field API Name:** `ssot__MeterExternalId__c`
- **Data Type:** TEXT
- **Description:** Reference to the external id of the meter asset the validated Resource/commodity Usage is a part of.

### RegisterExternalId

- **Field API Name:** `ssot__RegisterExternalId__c`
- **Data Type:** TEXT
- **Description:** Reference to the external id of the meter Register asset the validated Resource/commodity Usage is a part of.

### ServicePointExternalId

- **Field API Name:** `ssot__ServicePointExternalId__c`
- **Data Type:** TEXT
- **Description:** Reference to the metering asset supertype the Validated Resource/commodity Usage is a part of.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** Start date time from which the consumption is calculated.

### TimeOfUse

- **Field API Name:** `ssot__TimeOfUse__c`
- **Data Type:** TEXT
- **Description:** Time Of Use.
