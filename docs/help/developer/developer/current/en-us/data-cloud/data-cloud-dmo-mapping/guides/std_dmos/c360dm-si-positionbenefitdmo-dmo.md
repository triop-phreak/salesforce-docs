---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d12a766cd400a238979a8d2f1e541cf2ffa1ecc199b985c741f1c6087d659c04
title: Position Benefit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-positionbenefitdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-positionbenefitdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73ed2c696444b96037d16382d08c214811650e69084b1aa62df8a8b5cc7b28c9
products:
  - Data 360
---
# Position Benefit DMO

Represents how a position and benefit are related

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PositionBenefit_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BenefitId** has a FOREIGNKEY relationship with the [Benefit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitdmo-dmo.md) `Id` field.
- **PositionId** has a FOREIGNKEY relationship with the [Position DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-positiondmo-dmo.md) `Id` field.


## Fields

- [BenefitId](#benefitid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BenefitId](#kq_benefitid)
- [KQ_Id](#kq_id)
- [KQ_PositionId](#kq_positionid)
- [PositionId](#positionid)

### BenefitId

- **Field API Name:** `BenefitId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BenefitId

- **Field API Name:** `KQ_BenefitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PositionId

- **Field API Name:** `KQ_PositionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PositionId

### PositionId

- **Field API Name:** `PositionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
