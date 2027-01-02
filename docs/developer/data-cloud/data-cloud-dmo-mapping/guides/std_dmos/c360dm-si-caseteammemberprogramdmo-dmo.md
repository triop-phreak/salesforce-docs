---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2d299a593c290b1df3d93e83c4b602e4c369c136dd67ee0d1c51556e936dcd2
title: Case Team Member Program DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-caseteammemberprogramdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caseteammemberprogramdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4efaca2d94a7ba2fa73d937504f49ca767cf84663c4b9c049e65aed68dc078fd
products:
  - Data 360
---
# Case Team Member Program DMO

## Object Properties

**Object API Name:** `ssot__CaseTeamMemberProgram__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProgramId** has a FOREIGNKEY relationship with the [Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.


## Fields

- [CaseId](#caseid)
- [CaseTeamMemberId](#caseteammemberid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CaseId](#kq_caseid)
- [KQ_Id](#kq_id)
- [KQ_ProgramId](#kq_programid)
- [Name](#name)
- [ProgramId](#programid)

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The case that's associated with the case team member.

### CaseTeamMemberId

- **Field API Name:** `ssot__CaseTeamMemberId__c`
- **Data Type:** TEXT
- **Description:** The case team member that's  mapped to one or more programs.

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
- **Description:** A unique, system-generated identifier for this CaseTeamMemberProgram record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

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
- **Description:** The name of the Case Team Member Program.

### ProgramId

- **Field API Name:** `ssot__ProgramId__c`
- **Data Type:** TEXT
- **Description:** The program that's  mapped to case team members.
