---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ee94a5929a37514eb840aef5967f533aba9e2602e651505b979ff49839cfe8a
title: Fulfillment Order Product Tax DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-fulfillmentorderproducttaxdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentorderproducttaxdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6c7d8d25037a367b0274da14034305b91fadc9fe44c339a61936f62960974c4
products:
  - Data 360
---
# Fulfillment Order Product Tax DMO

## Object Properties

**Object API Name:** `ssot__FulfillmentOrderProductTax__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FulfillmentOrderTaxId** has a FOREIGNKEY relationship with the [Fulfillment Order Tax DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentordertaxdmo-dmo.md) `Id` field.
- **FulfillmentOrderProductId** has a FOREIGNKEY relationship with the [Fulfillment Order Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentorderproductdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FulfillmentOrderProductId](#fulfillmentorderproductid)
- [FulfillmentOrderProductTaxAmount](#fulfillmentorderproducttaxamount)
- [FulfillmentOrderTaxId](#fulfillmentordertaxid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FulfillmentOrderProductId](#kq_fulfillmentorderproductid)
- [KQ_FulfillmentOrderTaxId](#kq_fulfillmentordertaxid)
- [KQ_Id](#kq_id)
- [Name](#name)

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

### FulfillmentOrderProductId

- **Field API Name:** `ssot__FulfillmentOrderProductId__c`
- **Data Type:** TEXT
- **Description:** The Fulfillment Order Product for which the tax was applied.

### FulfillmentOrderProductTaxAmount

- **Field API Name:** `ssot__FulfillmentOrderProductTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Required. Amount of tax represented by the FulfillmentOrderItemTax.

### FulfillmentOrderTaxId

- **Field API Name:** `ssot__FulfillmentOrderTaxId__c`
- **Data Type:** TEXT
- **Description:** A grouping of data and relationships that are common to Fulfillment Order Product Tax and Fulfillment Order Price Adjustment Tax.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FulfillmentOrderProductTax record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FulfillmentOrderProductId

- **Field API Name:** `KQ_FulfillmentOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FulfillmentOrderProductId

### KQ_FulfillmentOrderTaxId

- **Field API Name:** `KQ_FulfillmentOrderTaxId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FulfillmentOrderTaxId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Short name of the Fulfillment Order Product Tax.
