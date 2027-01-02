---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93cb97cd6972e1e1072304231324f82ab4c5cdfc53c53511383b9709851c0ee1
title: Fulfillment Step Source DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-fulfillmentstepsourcedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentstepsourcedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c63cb759cd1f71c641bdb8a0910b7b2ef28691965aeaf6e2a584ac3d2ba7b94b
products:
  - Data 360
---
# Fulfillment Step Source DMO

## Object Properties

**Object API Name:** `ssot__FulfillmentStepSource__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SourceOrderProductId** has a FOREIGNKEY relationship with the [Sales Order Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductdmo-dmo.md) `Id` field.
- **FulfillmentStepId** has a FOREIGNKEY relationship with the [Fulfillment Step DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentstepdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FulfillmentStepId](#fulfillmentstepid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FulfillmentStepId](#kq_fulfillmentstepid)
- [KQ_Id](#kq_id)
- [KQ_SourceOrderProductId](#kq_sourceorderproductid)
- [SourceOrderProductId](#sourceorderproductid)
- [SourceOrderProductObject](#sourceorderproductobject)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FulfillmentStepId

- **Field API Name:** `ssot__FulfillmentStepId__c`
- **Data Type:** TEXT
- **Description:** Name of the source fulfillment step.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FulfillmentStepSource record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FulfillmentStepId

- **Field API Name:** `KQ_FulfillmentStepId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FulfillmentStepId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SourceOrderProductId

- **Field API Name:** `KQ_SourceOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceOrderProductId

### SourceOrderProductId

- **Field API Name:** `ssot__SourceOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Name of the source item (Order Item or Fulfillment Order Line in Order Fulfillment use case).

### SourceOrderProductObject

- **Field API Name:** `ssot__SourceOrderProductObject__c`
- **Data Type:** TEXT
- **Description:** The source of the Source Order Product.
