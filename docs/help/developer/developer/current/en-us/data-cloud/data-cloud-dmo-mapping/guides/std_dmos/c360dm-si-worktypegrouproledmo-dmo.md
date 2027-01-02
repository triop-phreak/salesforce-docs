---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ff3b3dabb6454fbb440bd9bf42448eae8e9e9764fae31985519deebab6e0c1b
title: Work Type Group Role DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-worktypegrouproledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-worktypegrouproledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c5ec3a942d9c22c49d0034f2dcf2cbf7c033f31f0a74e294a399f4073faa44c
products:
  - Data 360
---
# Work Type Group Role DMO

## Object Properties

**Object API Name:** `ssot__WorkTypeGroupRole__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [CaseTeamRoleText](#caseteamroletext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)

### CaseTeamRoleText

- **Field API Name:** `ssot__CaseTeamRoleText__c`
- **Data Type:** TEXT
- **Description:** The Work Type Group (appointment topic) assigned to the related Case Team Role.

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
- **Description:** Required. A unique, system-generated identifier for this WorkTypeGroupRole record. Maximum size is 15 characters.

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
- **Description:** The name of the Work Type Group Role.
