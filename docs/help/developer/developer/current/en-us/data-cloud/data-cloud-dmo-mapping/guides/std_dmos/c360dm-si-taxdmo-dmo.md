---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8b8c454342237492332b50ada0253876406f08edafcfeccc8669ff5f1907fc3
title: Tax DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-taxdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59062243c41b19aa37a84bdc2344217489b4a0d353ab797d61995429ecfbc498
products:
  - Data 360
---
# Tax DMO

## Object Properties

**Object API Name:** `ssot__Tax__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TaxAddressStateProvinceCodeId** has a FOREIGNKEY relationship with the [State Province DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stateprovincedmo-dmo.md) `Id` field.
- **SalesOrderProductTaxId** has a FOREIGNKEY relationship with the [Sales Order Product Tax DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproducttaxdmo-dmo.md) `Id` field.
- **SalesOrderProductPriceAdjTaxId** has a FOREIGNKEY relationship with the [Sales Order Product Price Adjustment Tax DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductpriceadjustmenttaxdmo-dmo.md) `Id` field.
- **OriginalTaxId** has a FOREIGNKEY relationship with the [Tax DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [CurrencyCode](#currencycode)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_OriginalTaxId](#kq_originaltaxid)
- [KQ_SalesOrderProductPriceAdjTaxId](#kq_salesorderproductpriceadjtaxid)
- [KQ_SalesOrderProductTaxId](#kq_salesorderproducttaxid)
- [KQ_TaxAddressStateProvinceCodeId](#kq_taxaddressstateprovincecodeid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [OriginalTaxId](#originaltaxid)
- [SalesOrderProductPriceAdjTaxId](#salesorderproductpriceadjtaxid)
- [SalesOrderProductTaxId](#salesorderproducttaxid)
- [SalesOrderTaxAmount](#salesordertaxamount)
- [SalesOrderTaxType](#salesordertaxtype)
- [TaxAddressCityName](#taxaddresscityname)
- [TaxAddressCountryCode](#taxaddresscountrycode)
- [TaxAddressPostalCode](#taxaddresspostalcode)
- [TaxAddressStateProvinceCodeId](#taxaddressstateprovincecodeid)
- [TaxAddressStreet1Text](#taxaddressstreet1text)
- [TaxAddressStreet2Text](#taxaddressstreet2text)
- [TaxClass](#taxclass)
- [TaxErrorMessageText](#taxerrormessagetext)
- [TaxPolicy](#taxpolicy)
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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Tax record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OriginalTaxId

- **Field API Name:** `KQ_OriginalTaxId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OriginalTaxId

### KQ_SalesOrderProductPriceAdjTaxId

- **Field API Name:** `KQ_SalesOrderProductPriceAdjTaxId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderProductPriceAdjTaxId

### KQ_SalesOrderProductTaxId

- **Field API Name:** `KQ_SalesOrderProductTaxId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderProductTaxId

### KQ_TaxAddressStateProvinceCodeId

- **Field API Name:** `KQ_TaxAddressStateProvinceCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TaxAddressStateProvinceCodeId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. Name of the OrderItemTaxLineItemSummary. Maximum size is 255 characters.

### OriginalTaxId

- **Field API Name:** `ssot__OriginalTaxId__c`
- **Data Type:** TEXT
- **Description:** For a change order scenario, a reference to the original definition of the sales Order's Tax.

### SalesOrderProductPriceAdjTaxId

- **Field API Name:** `ssot__SalesOrderProductPriceAdjTaxId__c`
- **Data Type:** TEXT
- **Description:** A tax on an adjustment to the price of a Sales Order Product.

### SalesOrderProductTaxId

- **Field API Name:** `ssot__SalesOrderProductTaxId__c`
- **Data Type:** TEXT
- **Description:** A tax on the price of a Sales Order Product.

### SalesOrderTaxAmount

- **Field API Name:** `ssot__SalesOrderTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of the tax. For example, $1.13 if the currency is USD.

### SalesOrderTaxType

- **Field API Name:** `ssot__SalesOrderTaxType__c`
- **Data Type:** TEXT
- **Description:** Required. Indicates whether the Amount is actual or estimated. Possible values are: - Actual - Estimated If the OrderLifeCycleType field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field. Maximum size is 36 characters.

### TaxAddressCityName

- **Field API Name:** `ssot__TaxAddressCityName__c`
- **Data Type:** TEXT
- **Description:** The city of an address used for tax assessment.

### TaxAddressCountryCode

- **Field API Name:** `ssot__TaxAddressCountryCode__c`
- **Data Type:** TEXT
- **Description:** The country code of an address used for tax assessment.

### TaxAddressPostalCode

- **Field API Name:** `ssot__TaxAddressPostalCode__c`
- **Data Type:** TEXT
- **Description:** The postal code of an address used for tax assessment.

### TaxAddressStateProvinceCodeId

- **Field API Name:** `ssot__TaxAddressStateProvinceCodeId__c`
- **Data Type:** TEXT
- **Description:** The state/province code of an address used for tax assessment.

### TaxAddressStreet1Text

- **Field API Name:** `ssot__TaxAddressStreet1Text__c`
- **Data Type:** TEXT
- **Description:** The first line of an address used for tax assessment.

### TaxAddressStreet2Text

- **Field API Name:** `ssot__TaxAddressStreet2Text__c`
- **Data Type:** TEXT
- **Description:** The second line of an address used for tax assessment.

### TaxClass

- **Field API Name:** `ssot__TaxClass__c`
- **Data Type:** TEXT
- **Description:** Classifications of taxes relate to taxation based on the item purchased, or the jurisdiction in which the seller or buyer are located.

### TaxErrorMessageText

- **Field API Name:** `ssot__TaxErrorMessageText__c`
- **Data Type:** TEXT
- **Description:** An error generated by the tax calculation algorithm.

### TaxPolicy

- **Field API Name:** `ssot__TaxPolicy__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the tax policy.

### TaxRatePercent

- **Field API Name:** `ssot__TaxRatePercent__c`
- **Data Type:** DOUBLE
- **Description:** Required. Tax rate used to calculate the Amount. If the OrderLifeCycleType field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.
