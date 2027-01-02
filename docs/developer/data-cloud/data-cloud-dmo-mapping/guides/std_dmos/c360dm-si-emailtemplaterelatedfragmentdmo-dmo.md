---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4b6cbe6481ec76e1034b7858f577dbaef8fb4c517226870afcecb4a86d404c4
title: Email Template Related Fragment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-emailtemplaterelatedfragmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailtemplaterelatedfragmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dddf77bbb8d2ef8101f3990623a20e59ee1dcfb6405bf762f4863417852bf1f
products:
  - Data 360
---
# Email Template Related Fragment DMO

Represents the connectors that links email templates and fragments together.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EmailTemplateRelatedFragment_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EmailTemplateFragmentId** has a FOREIGNKEY relationship with the [Email Template Fragment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailtemplatefragmentdmo-dmo.md) `Id` field.
- **EmailTemplateId** has a FOREIGNKEY relationship with the [Email Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailtemplatedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmailTemplateFragmentId](#emailtemplatefragmentid)
- [EmailTemplateId](#emailtemplateid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_EmailTemplateFragmentId](#kq_emailtemplatefragmentid)
- [KQ_EmailTemplateId](#kq_emailtemplateid)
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

### EmailTemplateFragmentId

- **Field API Name:** `EmailTemplateFragmentId__c`
- **Data Type:** TEXT
- **Description:** The Life Science Email Template Fragment associated with this record

### EmailTemplateId

- **Field API Name:** `EmailTemplateId__c`
- **Data Type:** TEXT
- **Description:** The Life Science Email Template associated with this record

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this Email Template Related Fragment record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_EmailTemplateFragmentId

- **Field API Name:** `KQ_EmailTemplateFragmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EmailTemplateFragmentId

### KQ_EmailTemplateId

- **Field API Name:** `KQ_EmailTemplateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EmailTemplateId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
