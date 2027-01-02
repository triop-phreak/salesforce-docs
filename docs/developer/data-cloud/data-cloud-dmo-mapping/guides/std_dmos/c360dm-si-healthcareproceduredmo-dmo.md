---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49fa49e1a49eff1226b95bac9bd3f794693fb2482c1745e6ac75b9d78b43bbf5
title: Healthcare Procedure DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-healthcareproceduredmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproceduredmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87f5e53423e35489f2db17924a4f6bb995db1d03a37a72826d2fcaa1c1163eec
products:
  - Data 360
---
# Healthcare Procedure DMO

## Object Properties

**Object API Name:** `ssot__HealthcareProcedure__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveDate](#effectivedate)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ProcedureCategoryText](#procedurecategorytext)
- [ProcedureCodeDescription](#procedurecodedescription)
- [ProcedureCodeShortDescription](#procedurecodeshortdescription)
- [ProcedureCodeText](#procedurecodetext)
- [ProcedureCodeTypeText](#procedurecodetypetext)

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

### EffectiveDate

- **Field API Name:** `ssot__EffectiveDate__c`
- **Data Type:** DATEONLY
- **Description:** Start date for the code.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** End date for the code.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this HealthcareProcedure record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a healthcare procedure.

### ProcedureCategoryText

- **Field API Name:** `ssot__ProcedureCategoryText__c`
- **Data Type:** TEXT
- **Description:** Category of the procedure code such as anesthesia, surgery, radiology, and so on.

### ProcedureCodeDescription

- **Field API Name:** `ssot__ProcedureCodeDescription__c`
- **Data Type:** TEXT
- **Description:** Description of the procedure code.

### ProcedureCodeShortDescription

- **Field API Name:** `ssot__ProcedureCodeShortDescription__c`
- **Data Type:** TEXT
- **Description:** Short description of the procedure code.

### ProcedureCodeText

- **Field API Name:** `ssot__ProcedureCodeText__c`
- **Data Type:** TEXT
- **Description:** Industry standard procedure code such as CPT or HCPCS.

### ProcedureCodeTypeText

- **Field API Name:** `ssot__ProcedureCodeTypeText__c`
- **Data Type:** TEXT
- **Description:** Type of procedure code represented in the record such as CPT or HCPCS.
