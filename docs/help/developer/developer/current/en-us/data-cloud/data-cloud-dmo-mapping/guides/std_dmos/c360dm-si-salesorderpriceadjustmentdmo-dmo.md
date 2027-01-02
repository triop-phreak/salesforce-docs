---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 710f65e12d0acb1d550fff3fd3dadaff9e58904aca8a6d6a3509cf953ca33608
title: Sales Order Price Adjustment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-salesorderpriceadjustmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderpriceadjustmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d07ba1f5775fb00b695811f4dd326fcecc5b6ca3d17dd6f0f7473a92c91fea30
products:
  - Data 360
---
# Sales Order Price Adjustment DMO

## Object Properties

**Object API Name:** `ssot__SalesOrderPriceAdjustment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SalesOrderId** has a FOREIGNKEY relationship with the [Sales Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdmo-dmo.md) `Id` field.
- **PriceAdjustmentGroupId** has a FOREIGNKEY relationship with the [Price Adjustment Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-priceadjustmentgroupdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [Currency](#currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GrandTotalAmount](#grandtotalamount)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PriceAdjustmentGroupId](#kq_priceadjustmentgroupid)
- [KQ_SalesOrderId](#kq_salesorderid)
- [LastModifiedDate](#lastmodifieddate)
- [PriceAdjustmentGroupId](#priceadjustmentgroupid)
- [SalesOrderId](#salesorderid)
- [TotalAdjustmentTaxAmount](#totaladjustmenttaxamount)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

### Currency

- **Field API Name:** `ssot__Currency__c`
- **Data Type:** TEXT
- **Description:** ISO 4217 currency code associated with the record.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GrandTotalAmount

- **Field API Name:** `ssot__GrandTotalAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total, including tax, of the associated OrderItemAdjustmentLineSummaries.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SalesOrderPriceAdjustment record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PriceAdjustmentGroupId

- **Field API Name:** `KQ_PriceAdjustmentGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PriceAdjustmentGroupId

### KQ_SalesOrderId

- **Field API Name:** `KQ_SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### PriceAdjustmentGroupId

- **Field API Name:** `ssot__PriceAdjustmentGroupId__c`
- **Data Type:** TEXT
- **Description:** Allows joining between the subtype (Sales Order Price Adjustment) and its supertype, Price Adjustment Group.

### SalesOrderId

- **Field API Name:** `ssot__SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** Required. ID of the OrderSummary associated with the OrderAdjustmentGroupSummary. Maximum size is 36 characters.

### TotalAdjustmentTaxAmount

- **Field API Name:** `ssot__TotalAdjustmentTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Tax on the TotalAmount.
