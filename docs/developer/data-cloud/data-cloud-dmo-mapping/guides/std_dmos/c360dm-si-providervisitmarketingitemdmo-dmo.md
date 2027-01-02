---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0b5c89999a4cdc875be8a5e355d1b99826c29a952f64cb7c115c038a04b4f5b
title: Provider Visit Marketing Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-providervisitmarketingitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-providervisitmarketingitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e1d27e01cb0c38ac76e98db6dc6c9cb476b8deeda599d32f7e1b97d71f56c3c
products:
  - Data 360
---
# Provider Visit Marketing Item DMO

## Object Properties

**Object API Name:** `ssot__ProviderVisitMarketingItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProviderVisitId** has a FOREIGNKEY relationship with the [Provider Visit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-providervisitdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.


## Fields

- [AdditionalInformationText](#additionalinformationtext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ProductId](#kq_productid)
- [KQ_ProviderVisitId](#kq_providervisitid)
- [ProductId](#productid)
- [ProductObject](#productobject)
- [ProviderVisitId](#providervisitid)
- [Quantity](#quantity)

### AdditionalInformationText

- **Field API Name:** `ssot__AdditionalInformationText__c`
- **Data Type:** TEXT
- **Description:** Information captured on signature capture or Provider Visit submission for auditability.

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
- **Description:** Required. A unique, system-generated identifier for this ProviderVisitMarketingItem record. Maximum size is 15 characters.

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

### KQ_ProviderVisitId

- **Field API Name:** `KQ_ProviderVisitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProviderVisitId

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** The product discussed during the Provider Visit.

### ProductObject

- **Field API Name:** `ssot__ProductObject__c`
- **Data Type:** TEXT
- **Description:** The name of the product field record object.

### ProviderVisitId

- **Field API Name:** `ssot__ProviderVisitId__c`
- **Data Type:** TEXT
- **Description:** The associated Provider Visit record.

### Quantity

- **Field API Name:** `ssot__Quantity__c`
- **Data Type:** DOUBLE
- **Description:** Quantity of the marketing items disbursed to the provider.
