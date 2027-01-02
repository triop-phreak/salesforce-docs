---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f51ebcf8f3430d88f174212ffc8b80da53ad914a1aba8a749f28cbbe8e6d1c9c
title: Software Application DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-softwareapplicationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-softwareapplicationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 850ad3340646a77c09823f88b036d7061b4db36f536075536d22fd369b9fb4d1
products:
  - Data 360
---
# Software Application DMO

## Object Properties

**Object API Name:** `ssot__SoftwareApplication__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductId** has a FOREIGNKEY relationship with the [Master Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-masterproductdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Goods Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goodsproductdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Bundle Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-bundleproductdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ProductId](#kq_productid)
- [ProductId](#productid)
- [ProviderTokenText](#providertokentext)
- [SoftwareApplicationName](#softwareapplicationname)
- [SoftwareApplicationTypeId](#softwareapplicationtypeid)
- [VersionNumber](#versionnumber)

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
- **Description:** A unique, system-generated identifier for this record.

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

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ProviderTokenText

- **Field API Name:** `ssot__ProviderTokenText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the provider token text.

### SoftwareApplicationName

- **Field API Name:** `ssot__SoftwareApplicationName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the software application name.

### SoftwareApplicationTypeId

- **Field API Name:** `ssot__SoftwareApplicationTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### VersionNumber

- **Field API Name:** `ssot__VersionNumber__c`
- **Data Type:** TEXT
- **Description:** Version number associated with the record or object.
