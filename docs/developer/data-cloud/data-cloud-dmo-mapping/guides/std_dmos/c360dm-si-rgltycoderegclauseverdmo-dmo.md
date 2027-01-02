---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e46d1bd654724bc7a00a4e5139865dfb9d48b008c5f5f70938b95600917b21d
title: Regulatory Code Regulation Clause Ver DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-rgltycoderegclauseverdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rgltycoderegclauseverdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d4d2f7ad30e673a999045ded08065a5fcfb6f2293ea3785d030c4657beb5b8c
products:
  - Data 360
---
# Regulatory Code Regulation Clause Ver DMO

## Object Properties

**Object API Name:** `ssot__RgltyCodeRegClauseVer__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RegulatoryCodeId** has a FOREIGNKEY relationship with the [Regulatory Code DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatorycodedmo-dmo.md) `Id` field.
- **RegulationClVerId** has a FOREIGNKEY relationship with the [Regulation Clause Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulationclauseversiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_RegulationClVerId](#kq_regulationclverid)
- [KQ_RegulatoryCodeId](#kq_regulatorycodeid)
- [Name](#name)
- [RegulationClVerId](#regulationclverid)
- [RegulatoryCodeId](#regulatorycodeid)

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
- **Description:** Required. A unique, system-generated identifier for this RgltyCodeRegClauseVer record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RegulationClVerId

- **Field API Name:** `KQ_RegulationClVerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulationClVerId

### KQ_RegulatoryCodeId

- **Field API Name:** `KQ_RegulatoryCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulatoryCodeId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Regulatory Code Regulation Clause Version.

### RegulationClVerId

- **Field API Name:** `ssot__RegulationClVerId__c`
- **Data Type:** TEXT
- **Description:** The Regulation Clause Version associated with the record.

### RegulatoryCodeId

- **Field API Name:** `ssot__RegulatoryCodeId__c`
- **Data Type:** TEXT
- **Description:** The Regulatory Code associated with the record.
