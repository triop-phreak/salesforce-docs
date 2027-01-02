---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f1f616db18e2ab481e5bcf68b7f0c97332e3de7bc560b2bb89fad9804b96312
title: Care Program Team Member Role Period DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careprogramteammemberroleperioddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramteammemberroleperioddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06069828193b3d3e7a0782981b0aa70f8db96be3d7687dab495dce010e7573a2
products:
  - Data 360
---
# Care Program Team Member Role Period DMO

## Object Properties

**Object API Name:** `ssot__CareProgramTeamMemberRolePeriod__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CareProgramTeamMemberId** has a FOREIGNKEY relationship with the [Care Program Team Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramteammemberdmo-dmo.md) `Id` field.


## Fields

- [CareProgramTeamMemberId](#careprogramteammemberid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CareProgramTeamMemberId](#kq_careprogramteammemberid)
- [KQ_Id](#kq_id)
- [Role](#role)

### CareProgramTeamMemberId

- **Field API Name:** `ssot__CareProgramTeamMemberId__c`
- **Data Type:** TEXT
- **Description:** Care program Team Member to which the role Period record corresponds to.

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

### EffectiveEndDate

- **Field API Name:** `ssot__EffectiveEndDate__c`
- **Data Type:** DATETIME
- **Description:** Effective End Date of the role.

### EffectiveStartDate

- **Field API Name:** `ssot__EffectiveStartDate__c`
- **Data Type:** DATETIME
- **Description:** Effective Start Date of the role.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CareProgramTeamMemberRolePeriod record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CareProgramTeamMemberId

- **Field API Name:** `KQ_CareProgramTeamMemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramTeamMemberId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Role

- **Field API Name:** `ssot__Role__c`
- **Data Type:** TEXT
- **Description:** Role of the Care Program Team Member.
