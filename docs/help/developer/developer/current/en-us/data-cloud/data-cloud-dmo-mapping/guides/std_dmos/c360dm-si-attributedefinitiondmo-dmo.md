---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8623d2b2abcab6b26c51ff0c11dbf6fe9a5f417227a651f8bd833bcb4d97c71
title: Attribute Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-attributedefinitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-attributedefinitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0824dfe0a4b7dd5b2d9e4c2a71fdfb02cd210da94aa91df4560b2b7ef6f80f26
products:
  - Data 360
---
# Attribute Definition DMO

Represents the definition of a custom attribute, including its name, object, data type, and localization and site-specific settings.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AttributeDefinition_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [AttributeName](#attributename)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DataType](#datatype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsLocalizable](#islocalizable)
- [IsSiteSpecific](#issitespecific)
- [KQ_Id](#kq_id)
- [ObjectName](#objectname)

### AttributeName

- **Field API Name:** `AttributeName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the attribute name.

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

### DataType

- **Field API Name:** `DataType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the data type.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsLocalizable

- **Field API Name:** `IsLocalizable__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is localizable (true) or not (false).

### IsSiteSpecific

- **Field API Name:** `IsSiteSpecific__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is site specific (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ObjectName

- **Field API Name:** `ObjectName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the object name.
