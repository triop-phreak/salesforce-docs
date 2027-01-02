---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5999eb51f447e3837117428689d42f0f14fb14ca28df8fd11a8795c2839c1f1
title: Rebate Pgm Rbt Type Bnft Mapping DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-rebatepgmrbttypebnftmappingdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebatepgmrbttypebnftmappingdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b9a80cc600bf81ea4078cd3c21461caa6f474a0534e4affde18147aff71649b
products:
  - Data 360
---
# Rebate Pgm Rbt Type Bnft Mapping DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RebatePgmRbtTypeBnftMapping_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProgramRebateTypeId** has a FOREIGNKEY relationship with the [Rebate Program Rebate Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogramrebatetypedmo-dmo.md) `Id` field.


## Fields

- [AggregateFieldName](#aggregatefieldname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ProgramRebateTypeId](#kq_programrebatetypeid)
- [MappingName](#mappingname)
- [PayoutSourceField](#payoutsourcefield)
- [ProgramRebateTypeId](#programrebatetypeid)
- [RebateTypeBenefitFieldName](#rebatetypebenefitfieldname)

### AggregateFieldName

- **Field API Name:** `AggregateFieldName__c`
- **Data Type:** TEXT
- **Description:** Used to describe the join conditions between the aggregate object and the Program Rebate Type Benefit entity

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProgramRebateTypeId

- **Field API Name:** `KQ_ProgramRebateTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramRebateTypeId

### MappingName

- **Field API Name:** `MappingName__c`
- **Data Type:** TEXT
- **Description:** Name of the Mapping

### PayoutSourceField

- **Field API Name:** `PayoutSourceField__c`
- **Data Type:** TEXT
- **Description:** Payout Source Field

### ProgramRebateTypeId

- **Field API Name:** `ProgramRebateTypeId__c`
- **Data Type:** TEXT
- **Description:** Associated Program Rebate Type

### RebateTypeBenefitFieldName

- **Field API Name:** `RebateTypeBenefitFieldName__c`
- **Data Type:** TEXT
- **Description:** Benefit Field
