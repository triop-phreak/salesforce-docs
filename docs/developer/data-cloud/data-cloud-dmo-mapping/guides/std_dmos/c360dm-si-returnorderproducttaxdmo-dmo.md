---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abee18a4f263e99c0f050b2c35a93eb5366cda33214722b75f1a04f9f3fb91a9
title: Return Order Product Tax DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-returnorderproducttaxdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-returnorderproducttaxdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51025aba5e8c0905f33b0cef7df113ca9670e111468c2ae4c8a6bfd03d12c706
products:
  - Data 360
---
# Return Order Product Tax DMO

## Object Properties

**Object API Name:** `ssot__ReturnOrderProductTax__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReturnOrderProductPriceAdjId** has a FOREIGNKEY relationship with the [Return Order Product Price Adjustment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-returnorderprodpriceadjdmo-dmo.md) `Id` field.
- **ReturnOrderProductId** has a FOREIGNKEY relationship with the [Return Order Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-returnorderproductdmo-dmo.md) `Id` field.
- **SalesOrderProductTaxId** has a FOREIGNKEY relationship with the [Sales Order Product Tax DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproducttaxdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [Currency](#currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ReturnOrderProductId](#kq_returnorderproductid)
- [KQ_ReturnOrderProductPriceAdjId](#kq_returnorderproductpriceadjid)
- [KQ_SalesOrderProductTaxId](#kq_salesorderproducttaxid)
- [Name](#name)
- [ReturnOrderProductId](#returnorderproductid)
- [ReturnOrderProductPriceAdjId](#returnorderproductpriceadjid)
- [ReturnOrderProductTaxType](#returnorderproducttaxtype)
- [SalesOrderProductTaxId](#salesorderproducttaxid)
- [TaxAmount](#taxamount)
- [TaxEffectiveDate](#taxeffectivedate)
- [TaxRatePercent](#taxratepercent)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the return order item tax. Maximum size is 255 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ReturnOrderProductTax record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReturnOrderProductId

- **Field API Name:** `KQ_ReturnOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReturnOrderProductId

### KQ_ReturnOrderProductPriceAdjId

- **Field API Name:** `KQ_ReturnOrderProductPriceAdjId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReturnOrderProductPriceAdjId

### KQ_SalesOrderProductTaxId

- **Field API Name:** `KQ_SalesOrderProductTaxId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderProductTaxId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** ID of the return order item tax. Maximum size is 255 characters.

### ReturnOrderProductId

- **Field API Name:** `ssot__ReturnOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Required. If this object represents a tax on a return order line item, this value is the ID of that item. If this object represents a tax on an adjustment, this value is the ID of the return order line item to which the adjustment applies. This is a relationship field. Maximum size is 15 characters.

### ReturnOrderProductPriceAdjId

- **Field API Name:** `ssot__ReturnOrderProductPriceAdjId__c`
- **Data Type:** TEXT
- **Description:** If this object represents a tax on an adjustment, this value is the ID of the return order item adjustment to which the tax applies. If this value is null, the adjustment applies to a return order line item. This is a One to One (1:1) relationship field. ReturnOrderProductTaxs is the relationship name and Return Order Product Price Adjustment is the referenced object. Maximum size is 15 characters.

### ReturnOrderProductTaxType

- **Field API Name:** `ssot__ReturnOrderProductTaxType__c`
- **Data Type:** TEXT
- **Description:** Required. Shows whether the amount on the tax line is an estimate or the final calculated amount. Doesn’t set a value by default. Users can define automation to set and change the value as needed. Possible values are: - Actual - Estimated  Maximum size is 15 characters.

### SalesOrderProductTaxId

- **Field API Name:** `ssot__SalesOrderProductTaxId__c`
- **Data Type:** TEXT
- **Description:** ID of the order item tax line item summary associated with the order item summary that corresponds to the return order line item to which the tax applies. This is a One to One (1:1) relationship field. ReturnOrderProductTaxs is the relationship name and Sales Order Product Tax is the referenced object. Maximum size is 15 characters.

### TaxAmount

- **Field API Name:** `ssot__TaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Amount of tax represented by the return order item tax.

### TaxEffectiveDate

- **Field API Name:** `ssot__TaxEffectiveDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the tax effective date.

### TaxRatePercent

- **Field API Name:** `ssot__TaxRatePercent__c`
- **Data Type:** DOUBLE
- **Description:** Tax rate used to calculate the Amount.
