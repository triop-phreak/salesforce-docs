---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76d8692b198e1f318771a93b8f1cc4005dc7c5187e5e2908ef2d236f73c5ebc9
title: Compliance Control DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-compliancecontroldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancecontroldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4af61142691046587b85e1e96c6d7959bed57a5df6ce189149dcefe0f7a248c4
products:
  - Data 360
---
# Compliance Control DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ComplianceControl_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Fields

- [ApiName](#apiname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [FunctionalType](#functionaltype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsValidationControl](#isvalidationcontrol)
- [KQ_Id](#kq_id)
- [Name](#name)

### ApiName

- **Field API Name:** `ApiName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the api name.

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

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** Description of this record.

### FunctionalType

- **Field API Name:** `FunctionalType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the functional type.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsValidationControl

- **Field API Name:** `IsValidationControl__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is validation control (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.
