---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdff854303c55b44f7a98ccc24b7308062997e823ecd6d34a61eda6970dddb9b
title: Fulfillment Order Tax DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-fulfillmentordertaxdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentordertaxdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54fb604e9de9372b8c957b1a5a4a04558c279ee361603d76e21655e48fb9addc
products:
  - Data 360
---
# Fulfillment Order Tax DMO

## Object Properties

**Object API Name:** `ssot__FulfillmentOrderTax__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FulfillmentOrderProductTaxId** has a FOREIGNKEY relationship with the [Fulfillment Order Product Tax DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentorderproducttaxdmo-dmo.md) `Id` field.
- **FulfillmentOrderPriceAdjustmentTaxId** has a FOREIGNKEY relationship with the [Fulfillment Order Price Adjustment Tax DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentorderpriceadjtaxdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [CurrencyCode](#currencycode)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FulfillmentOrderPriceAdjustmentTaxId](#fulfillmentorderpriceadjustmenttaxid)
- [FulfillmentOrderProductTaxId](#fulfillmentorderproducttaxid)
- [FulfillmentOrderTaxType](#fulfillmentordertaxtype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FulfillmentOrderPriceAdjustmentTaxId](#kq_fulfillmentorderpriceadjustmenttaxid)
- [KQ_FulfillmentOrderProductTaxId](#kq_fulfillmentorderproducttaxid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [Number](#number)
- [TaxClass](#taxclass)
- [TaxEffectiveDate](#taxeffectivedate)
- [TaxErrorMessageText](#taxerrormessagetext)
- [TaxRatePercent](#taxratepercent)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

### CurrencyCode

- **Field API Name:** `ssot__CurrencyCode__c`
- **Data Type:** TEXT
- **Description:** ISO 4217 code identifying the currency used in the transaction or record.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FulfillmentOrderPriceAdjustmentTaxId

- **Field API Name:** `ssot__FulfillmentOrderPriceAdjustmentTaxId__c`
- **Data Type:** TEXT
- **Description:** A tax that's  calculated on an adjustment to the base price of a Fulfillment Order Product.

### FulfillmentOrderProductTaxId

- **Field API Name:** `ssot__FulfillmentOrderProductTaxId__c`
- **Data Type:** TEXT
- **Description:** A tax that's  calculated on the base price of a Fulfillment Order Product.

### FulfillmentOrderTaxType

- **Field API Name:** `ssot__FulfillmentOrderTaxType__c`
- **Data Type:** TEXT
- **Description:** Required. Indicates whether the Amount is actual or estimated. Possible values are: - Actual - Estimated  Maximum size is 36 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FulfillmentOrderTax record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FulfillmentOrderPriceAdjustmentTaxId

- **Field API Name:** `KQ_FulfillmentOrderPriceAdjustmentTaxId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FulfillmentOrderPriceAdjustmentTaxId

### KQ_FulfillmentOrderProductTaxId

- **Field API Name:** `KQ_FulfillmentOrderProductTaxId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FulfillmentOrderProductTaxId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name/description of the Sales Order Tax.

### Number

- **Field API Name:** `ssot__Number__c`
- **Data Type:** TEXT
- **Description:** Autonumber identifier for a Fulfillment Order Tax.

### TaxClass

- **Field API Name:** `ssot__TaxClass__c`
- **Data Type:** TEXT
- **Description:** Classifications of taxes relate to taxation based on the item purchased, or the jurisdiction in which the seller or buyer are located.

### TaxEffectiveDate

- **Field API Name:** `ssot__TaxEffectiveDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the tax effective date.

### TaxErrorMessageText

- **Field API Name:** `ssot__TaxErrorMessageText__c`
- **Data Type:** TEXT
- **Description:** An error generated by the tax calculation algorithm.

### TaxRatePercent

- **Field API Name:** `ssot__TaxRatePercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage rate that's  applied to another amount such as Product Total to calculate the tax.
