---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06ab3b79e699e6f9ef42decfe7c3cc2dd1fd786961cdc4782754728b53041235
title: Healthcare Service Detail DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-healthcareservicedetaildmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareservicedetaildmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61f56ca6136a3abcd06cd62fa466d959171932d3a482545e8025eaa1d6973d15
products:
  - Data 360
---
# Healthcare Service Detail DMO

Represents a junction object between a CareService and a CodeSetBundle. For example, this object links a healthcare service such as physical therapy to a set of related codes

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `HealthcareServiceDetail_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DetailCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **HealthcareServiceId** has a FOREIGNKEY relationship with the [Healthcare Service DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareservicedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DetailCodeId](#detailcodeid)
- [DetailType](#detailtype)
- [HealthcareServiceDetailName](#healthcareservicedetailname)
- [HealthcareServiceId](#healthcareserviceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DetailCodeId](#kq_detailcodeid)
- [KQ_HealthcareServiceId](#kq_healthcareserviceid)
- [KQ_Id](#kq_id)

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

### DetailCodeId

- **Field API Name:** `DetailCodeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DetailType

- **Field API Name:** `DetailType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the detail type.

### HealthcareServiceDetailName

- **Field API Name:** `HealthcareServiceDetailName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the healthcare service detail name.

### HealthcareServiceId

- **Field API Name:** `HealthcareServiceId__c`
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

### KQ_DetailCodeId

- **Field API Name:** `KQ_DetailCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DetailCodeId

### KQ_HealthcareServiceId

- **Field API Name:** `KQ_HealthcareServiceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareServiceId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
