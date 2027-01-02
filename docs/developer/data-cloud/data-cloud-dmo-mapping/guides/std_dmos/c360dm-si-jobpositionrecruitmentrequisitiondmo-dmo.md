---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7232aa11dd269b70e84320de7848394603210d116f1aa0b57c885866f647a2a
title: Job Position Recruitment Requisition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-jobpositionrecruitmentrequisitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-jobpositionrecruitmentrequisitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdaab722d50dd76b24da3d20256c094b51e8b163304b6850617e3414590c324d
products:
  - Data 360
---
# Job Position Recruitment Requisition DMO

## Object Properties

**Object API Name:** `ssot__JobPositionRecruitmentRequisition__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **JobPositionId** has a FOREIGNKEY relationship with the [Job Position DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-jobpositiondmo-dmo.md) `Id` field.
- **RecruitmentRequisitionId** has a FOREIGNKEY relationship with the [Recruitment Requisition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-recruitmentrequisitiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [JobPositionId](#jobpositionid)
- [KQ_Id](#kq_id)
- [KQ_JobPositionId](#kq_jobpositionid)
- [KQ_RecruitmentRequisitionId](#kq_recruitmentrequisitionid)
- [Name](#name)
- [RecruitmentRequisitionId](#recruitmentrequisitionid)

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

### EffectiveFromDate

- **Field API Name:** `ssot__EffectiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the job position recruitment requisition is effective.

### EffectiveToDate

- **Field API Name:** `ssot__EffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the job position recruitment requisition is no longer effective.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this JobPositionRecruitmentRequisition record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### JobPositionId

- **Field API Name:** `ssot__JobPositionId__c`
- **Data Type:** TEXT
- **Description:** The job position associated with the job position recruitment requisition.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_JobPositionId

- **Field API Name:** `KQ_JobPositionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for JobPositionId

### KQ_RecruitmentRequisitionId

- **Field API Name:** `KQ_RecruitmentRequisitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RecruitmentRequisitionId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the job position recruitment requisition.

### RecruitmentRequisitionId

- **Field API Name:** `ssot__RecruitmentRequisitionId__c`
- **Data Type:** TEXT
- **Description:** The recruitment requisition associated with the job position recruitment requisition.
