---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0267ad00364d8863c24c1926bfe5893a4b739de36de2a24d2436a253196f3edb
title: Sales Order Product Price Adjustment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-salesorderproductpriceadjustmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductpriceadjustmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3914557fb345d9ba360000b321d520715554d0d8e6789c0da3452b3a3be39ea2
products:
  - Data 360
---
# Sales Order Product Price Adjustment DMO

## Object Properties

**Object API Name:** `ssot__SalesOrderProductPriceAdjustment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PriceAdjustmentGroupId** has a FOREIGNKEY relationship with the [Price Adjustment Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-priceadjustmentgroupdmo-dmo.md) `Id` field.
- **SalesOrderPriceAdjustmentId** has a FOREIGNKEY relationship with the [Sales Order Price Adjustment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderpriceadjustmentdmo-dmo.md) `Id` field.
- **SalesOrderProductId** has a FOREIGNKEY relationship with the [Sales Order Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductdmo-dmo.md) `Id` field.


## Fields

- [AdjustmentAmount](#adjustmentamount)
- [AdjustmentTaxAmount](#adjustmenttaxamount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PriceAdjustmentGroupId](#kq_priceadjustmentgroupid)
- [KQ_SalesOrderPriceAdjustmentId](#kq_salesorderpriceadjustmentid)
- [KQ_SalesOrderProductId](#kq_salesorderproductid)
- [PriceAdjustmentGroupId](#priceadjustmentgroupid)
- [PriceAdjustmentTier](#priceadjustmenttier)
- [SalesOrderPriceAdjustmentId](#salesorderpriceadjustmentid)
- [SalesOrderProdtPriceAdjType](#salesorderprodtpriceadjtype)
- [SalesOrderProductId](#salesorderproductid)
- [SalesOrderProductPriceAdjAmt](#salesorderproductpriceadjamt)

### AdjustmentAmount

- **Field API Name:** `ssot__AdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Required. Amount, not including tax, of the OrderItemAdjustmentLineSummary. If the OrderLifeCycleType field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.

### AdjustmentTaxAmount

- **Field API Name:** `ssot__AdjustmentTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Tax on the Amount.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Required. Description of the OrderItemAdjustmentLineSummary. Maximum size is 255 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SalesOrderProductPriceAdjustment record. Maximum size is 36 characters.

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

### KQ_SalesOrderPriceAdjustmentId

- **Field API Name:** `KQ_SalesOrderPriceAdjustmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderPriceAdjustmentId

### KQ_SalesOrderProductId

- **Field API Name:** `KQ_SalesOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderProductId

### PriceAdjustmentGroupId

- **Field API Name:** `ssot__PriceAdjustmentGroupId__c`
- **Data Type:** TEXT
- **Description:** Allows joining between the subtype (Sales Order Product Price Adjustment) and its supertype, Price Adjustment Group.

### PriceAdjustmentTier

- **Field API Name:** `ssot__PriceAdjustmentTier__c`
- **Data Type:** TEXT
- **Description:** A price adjustment tier may optionally be related to a Sales Order Product Price Adjustment. Price adjustment tiers, child entity of Price adjustment schedule. For example: quantity 1-20, discount percentage: 10%, or quantity 20- (open end), discount amou.

### SalesOrderPriceAdjustmentId

- **Field API Name:** `ssot__SalesOrderPriceAdjustmentId__c`
- **Data Type:** TEXT
- **Description:** The valid until date, when decision or order is due from the customer, if the internal process allows additional days beyond the EffectiveToDate that's  provided to the customer.

### SalesOrderProdtPriceAdjType

- **Field API Name:** `ssot__SalesOrderProdtPriceAdjType__c`
- **Data Type:** TEXT
- **Description:** The type of Sales Order Product Price Adjustment: OrderProduct, Distributed (from order-level), or manual.

### SalesOrderProductId

- **Field API Name:** `ssot__SalesOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Required. ID of the OrderItemSummary to which the OrderItemAdjustmentLineSummary applies. Maximum size is 36 characters.

### SalesOrderProductPriceAdjAmt

- **Field API Name:** `ssot__SalesOrderProductPriceAdjAmt__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of the adjustment, inclusive of tax. This amount is equal to Amount plus TotalTaxAmount.
