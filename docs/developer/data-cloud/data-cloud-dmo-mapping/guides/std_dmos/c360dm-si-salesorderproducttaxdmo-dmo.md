---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e70fe83fa4cdfab4d79ea9ab911bdae6899a2d275fcf845bf4d43cb25990ade9
title: Sales Order Product Tax DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-salesorderproducttaxdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproducttaxdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70527746e519d2e8576e7e2f33f0b81f867b8b884bad2d182db7e486d0e1b1cf
products:
  - Data 360
---
# Sales Order Product Tax DMO

## Object Properties

**Object API Name:** `ssot__SalesOrderProductTax__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SalesOrderProductId** has a FOREIGNKEY relationship with the [Sales Order Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductdmo-dmo.md) `Id` field.
- **TaxId** has a FOREIGNKEY relationship with the [Tax DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxdmo-dmo.md) `Id` field.
- **OriginalSalesOrderProductTaxId** has a FOREIGNKEY relationship with the [Sales Order Product Tax DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproducttaxdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_OriginalSalesOrderProductTaxId](#kq_originalsalesorderproducttaxid)
- [KQ_SalesOrderProductId](#kq_salesorderproductid)
- [KQ_TaxId](#kq_taxid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [OriginalSalesOrderProductTaxId](#originalsalesorderproducttaxid)
- [SalesOrderProductId](#salesorderproductid)
- [SalesOrderTaxType](#salesordertaxtype)
- [TaxAmount](#taxamount)
- [TaxEffectiveDate](#taxeffectivedate)
- [TaxId](#taxid)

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
- **Description:** Required. Description of the OrderItemTaxLineItemSummary. Maximum size is 255 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SalesOrderProductTax record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OriginalSalesOrderProductTaxId

- **Field API Name:** `KQ_OriginalSalesOrderProductTaxId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OriginalSalesOrderProductTaxId

### KQ_SalesOrderProductId

- **Field API Name:** `KQ_SalesOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderProductId

### KQ_TaxId

- **Field API Name:** `KQ_TaxId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TaxId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. Name of the OrderItemTaxLineItemSummary. Maximum size is 255 characters.

### OriginalSalesOrderProductTaxId

- **Field API Name:** `ssot__OriginalSalesOrderProductTaxId__c`
- **Data Type:** TEXT
- **Description:** A tax item on an earlier version of the Sales Order Product.

### SalesOrderProductId

- **Field API Name:** `ssot__SalesOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Required. If this object represents tax on an OrderItemSummary, this value is the ID of that OrderItemSummary. If this object represents tax on an adjustment, this value is the ID of the OrderItemSummary to which the adjustment applies. Maximum size is 36 characters.

### SalesOrderTaxType

- **Field API Name:** `ssot__SalesOrderTaxType__c`
- **Data Type:** TEXT
- **Description:** Required. The type of tax applied to the Sales Order. Possible values are: - Actual - Estimated If the OrderLifeCycleType field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field. Maximum size is 36 characters.

### TaxAmount

- **Field API Name:** `ssot__TaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Required. Amount of tax represented by the OrderItemTaxLineItemSummary. If the OrderLifeCycleType field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.

### TaxEffectiveDate

- **Field API Name:** `ssot__TaxEffectiveDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the tax effective date.

### TaxId

- **Field API Name:** `ssot__TaxId__c`
- **Data Type:** TEXT
- **Description:** A charge that's  imposed by a government entity for public purposes. Types are aligned to phases of the process: SalesOrderTax, FulfillmentProductTax and ShipmentProductTax.
