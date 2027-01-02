---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d4f7b3ca23ffccf7d7ee17863004495f823d351904e208598456439381efa43
title: Authorization Application Asset DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-authorizationapplicationassetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-authorizationapplicationassetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 453475d69e0bc103005d8156051e1a301252baa28db8a5349f3329fa2f68c7bd
products:
  - Data 360
---
# Authorization Application Asset DMO

## Object Properties

**Object API Name:** `ssot__AuthorizationApplicationAsset__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AuthorizationId** has a FOREIGNKEY relationship with the [Party Business License DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partybusinesslicensedmo-dmo.md) `Id` field.
- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.


## Fields

- [AssetId](#assetid)
- [AuthorizationApplicationId](#authorizationapplicationid)
- [AuthorizationId](#authorizationid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssetId](#kq_assetid)
- [KQ_AuthorizationId](#kq_authorizationid)
- [KQ_Id](#kq_id)
- [Name](#name)

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Asset.

### AuthorizationApplicationId

- **Field API Name:** `ssot__AuthorizationApplicationId__c`
- **Data Type:** TEXT
- **Description:** The associated Regulatory Authorization Application.

### AuthorizationId

- **Field API Name:** `ssot__AuthorizationId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Authorization.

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
- **Description:** Required. A unique, system-generated identifier for this AuthorizationApplicationAsset record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssetId

- **Field API Name:** `KQ_AssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetId

### KQ_AuthorizationId

- **Field API Name:** `KQ_AuthorizationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AuthorizationId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the authorization application asset.
