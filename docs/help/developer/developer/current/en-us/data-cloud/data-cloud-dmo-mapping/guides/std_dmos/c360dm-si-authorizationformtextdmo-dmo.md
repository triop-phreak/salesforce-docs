---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf23b40e51a2ad8d02d9e1bbef308f54748ef52f6db5f80140590bc69561494f
title: Authorization Form Text DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-authorizationformtextdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-authorizationformtextdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a321304b2789247f4bcce676fe3c775a33ea449e5824624c183bba89c4a97a3e
products:
  - Data 360
---
# Authorization Form Text DMO

Represents an authorization form’s text and language settings.

## Object Properties

**Object API Name:** `ssot__AuthorizationFormText__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AuthorizationFormId](#authorizationformid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LocaleId](#localeid)
- [VersionNumber](#versionnumber)

### AuthorizationFormId

- **Field API Name:** `ssot__AuthorizationFormId__c`
- **Data Type:** TEXT
- **Description:** Required. The ID of the associated authorization form record.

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

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AuthorizationFormText record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LocaleId

- **Field API Name:** `ssot__LocaleId__c`
- **Data Type:** TEXT
- **Description:** A range of longitudes where a common standard time is used.

### VersionNumber

- **Field API Name:** `ssot__VersionNumber__c`
- **Data Type:** TEXT
- **Description:** An edition or variant of the authorization form text.
