---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a25c1ed389219ee702fe79d7fcf919e9ac851ee53a6e341636a7bbf208a7f16c
title: Care Program Assistance DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careprogramassistancedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramassistancedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad92ca5128e9a2619386184b2c1667f19f133145df035c293afba3cda161df5c
products:
  - Data 360
---
# Care Program Assistance DMO

## Object Properties

**Object API Name:** `ssot__CareProgramAssistance__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProgramId** has a FOREIGNKEY relationship with the [Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programdmo-dmo.md) `Id` field.
- **CareProgramProductId** has a FOREIGNKEY relationship with the [Care Program Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramproductdmo-dmo.md) `Id` field.
- **CareProgramId** has a FOREIGNKEY relationship with the [Care Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramdmo-dmo.md) `Id` field.


## Fields

- [CareProgramId](#careprogramid)
- [CareProgramProductId](#careprogramproductid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CareProgramId](#kq_careprogramid)
- [KQ_CareProgramProductId](#kq_careprogramproductid)
- [KQ_Id](#kq_id)
- [KQ_ProgramId](#kq_programid)
- [Name](#name)
- [ProgramId](#programid)

### CareProgramId

- **Field API Name:** `ssot__CareProgramId__c`
- **Data Type:** TEXT
- **Description:** The care program associated with the care program assistance.

### CareProgramProductId

- **Field API Name:** `ssot__CareProgramProductId__c`
- **Data Type:** TEXT
- **Description:** The care program product associated with the care program assistance.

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
- **Description:** Required. A unique, system-generated identifier for this CareProgramAssistance record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CareProgramId

- **Field API Name:** `KQ_CareProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramId

### KQ_CareProgramProductId

- **Field API Name:** `KQ_CareProgramProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramProductId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProgramId

- **Field API Name:** `KQ_ProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the care program assistance.

### ProgramId

- **Field API Name:** `ssot__ProgramId__c`
- **Data Type:** TEXT
- **Description:** The program associated with the care program assistance.
