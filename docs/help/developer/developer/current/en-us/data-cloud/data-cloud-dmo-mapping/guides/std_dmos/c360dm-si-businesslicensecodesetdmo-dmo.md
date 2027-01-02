---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e171ba34d4fef05c31165972800341a23becceb1cd333eafb83d29457bb5caef
title: Business License Code Set DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-businesslicensecodesetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businesslicensecodesetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab94a79fa5e29b9a5d111c45c45a32b0d8853ece61f1c15810a649af3426369b
products:
  - Data 360
---
# Business License Code Set DMO

Represents a junction between a business license and a code set.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BusinessLicenseCodeSet_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CodeSetId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **BusinessLicenseId** has a FOREIGNKEY relationship with the [Party Business License DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partybusinesslicensedmo-dmo.md) `Id` field.


## Fields

- [BusinessLicenseId](#businesslicenseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CodeSetId](#codesetid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BusinessLicenseId](#kq_businesslicenseid)
- [KQ_CodeSetId](#kq_codesetid)
- [KQ_Id](#kq_id)
- [LicenseCodeSetName](#licensecodesetname)

### BusinessLicenseId

- **Field API Name:** `BusinessLicenseId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CodeSetId

- **Field API Name:** `CodeSetId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### KQ_BusinessLicenseId

- **Field API Name:** `KQ_BusinessLicenseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BusinessLicenseId

### KQ_CodeSetId

- **Field API Name:** `KQ_CodeSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CodeSetId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LicenseCodeSetName

- **Field API Name:** `LicenseCodeSetName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the license code set name.
