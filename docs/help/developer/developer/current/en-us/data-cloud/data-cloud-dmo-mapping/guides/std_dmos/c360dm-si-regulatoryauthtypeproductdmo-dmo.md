---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96332a6a50eca158dc06eec9d764da55ababccd87ac7a86985e15624ffdc3569
title: Regulatory Auth Type Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-regulatoryauthtypeproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatoryauthtypeproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f361b2f18c9d34ebcb90077adb36915fa9c681e02c00c165c09ed1d1689a8490
products:
  - Data 360
---
# Regulatory Auth Type Product DMO

## Object Properties

**Object API Name:** `ssot__RegulatoryAuthTypeProduct__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RegulatoryAuthorizationTypeId** has a FOREIGNKEY relationship with the [Regulatory Authorization Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatoryauthorizationtypedmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ProductId](#kq_productid)
- [KQ_RegulatoryAuthorizationTypeId](#kq_regulatoryauthorizationtypeid)
- [Name](#name)
- [ProductId](#productid)
- [RegulatoryAuthorizationTypeId](#regulatoryauthorizationtypeid)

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RegulatoryAuthTypeProduct record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_RegulatoryAuthorizationTypeId

- **Field API Name:** `KQ_RegulatoryAuthorizationTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulatoryAuthorizationTypeId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the regulatory authorization type product.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** The product associated with the corresponding regulatory authorization type.

### RegulatoryAuthorizationTypeId

- **Field API Name:** `ssot__RegulatoryAuthorizationTypeId__c`
- **Data Type:** TEXT
- **Description:** The regulatory authorization type associated with the corresponding product.
