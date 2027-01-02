---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43e3125d56fe5ffb8c2809c547df8b09d2cb59647dcbc68c8ee54341dc9d45f3
title: Assortment Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assortmentproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assortmentproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb35d4621735e6593a559d3db01fca22f4267af88f0cbc0d85dc04c0b7ec1a90
products:
  - Data 360
---
# Assortment Product DMO

## Object Properties

**Object API Name:** `ssot__AssortmentProduct__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AssortmentId](#assortmentid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [FocusProductType](#focusproducttype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [ProductDistributionStatus](#productdistributionstatus)
- [ProductFacingValueNumber](#productfacingvaluenumber)
- [ProductId](#productid)
- [ProductSellingPrice](#productsellingprice)

### AssortmentId

- **Field API Name:** `ssot__AssortmentId__c`
- **Data Type:** TEXT
- **Description:** An array of products that are presented together.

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

### EffectiveEndDate

- **Field API Name:** `ssot__EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which the product is cease to effective under the assortment.

### EffectiveStartDate

- **Field API Name:** `ssot__EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start from which the product is effective under the assortment.

### FocusProductType

- **Field API Name:** `ssot__FocusProductType__c`
- **Data Type:** TEXT
- **Description:** Identifies the Focus Product Type, which represents the subset of products which are best selling items. These items are always prominently displayed and readily available. Sample value examples include: Top 10, Focus.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssortmentProduct record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** The listed product is active under the assortment if set to TRUE.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ProductDistributionStatus

- **Field API Name:** `ssot__ProductDistributionStatus__c`
- **Data Type:** TEXT
- **Description:** The distribution status of product, possible values are: Distributed, Not Distributed, Out of Stock.

### ProductFacingValueNumber

- **Field API Name:** `ssot__ProductFacingValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of product facing front ( visible to customer) on the retail shelf.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** What is intended to be sold. For example, goods, services, bundles, made to order products.

### ProductSellingPrice

- **Field API Name:** `ssot__ProductSellingPrice__c`
- **Data Type:** DOUBLE
- **Description:** The price at what which product is to be sold.
