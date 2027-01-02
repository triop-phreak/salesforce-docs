---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6812d0eef1e2763b78706fd1b6b755501a89fa349057a916ff61dd9f6cb001e
title: Required Skill DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-requiredskilldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-requiredskilldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23f093f48f368673d7ac1bd036b72ded30999809dd5bb63f68d94295f4166b74
products:
  - Data 360
---
# Required Skill DMO

## Object Properties

**Object API Name:** `ssot__RequiredSkill__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SkillId** has a FOREIGNKEY relationship with the [Skill DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-skilldmo-dmo.md) `Id` field.
- **RelatedRecordId** has a FOREIGNKEY relationship with the [Work Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-worktypedmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **RelatedRecordId** has a FOREIGNKEY relationship with the [Work Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workorderdmo-dmo.md) `Id` field.
- **RelatedRecordId** has a FOREIGNKEY relationship with the [Work Order Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workorderitemdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_RelatedRecordId](#kq_relatedrecordid)
- [KQ_SkillId](#kq_skillid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [RelatedRecordId](#relatedrecordid)
- [RelatedRecordObject](#relatedrecordobject)
- [SkillId](#skillid)
- [SkillLevelNumber](#skilllevelnumber)
- [SkillPriorityNumber](#skillprioritynumber)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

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
- **Description:** Required. A unique, system-generated identifier for this RequiredSkill record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### KQ_RelatedRecordId

- **Field API Name:** `KQ_RelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedRecordId

### KQ_SkillId

- **Field API Name:** `KQ_SkillId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SkillId

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this RequiredSkill record. Maximum size is 255 characters.

### RelatedRecordId

- **Field API Name:** `ssot__RelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related record like WorkOrder, WorkOrderItem for which the Skill is needed.

### RelatedRecordObject

- **Field API Name:** `ssot__RelatedRecordObject__c`
- **Data Type:** TEXT
- **Description:** Name of the related record object like WorkOrder, WorkOrderItem.

### SkillId

- **Field API Name:** `ssot__SkillId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related required Skill.

### SkillLevelNumber

- **Field API Name:** `ssot__SkillLevelNumber__c`
- **Data Type:** DOUBLE
- **Description:** The level of the skill required. Skill levels can range from zero to 99.99. Depending on your business needs, you can have the skill level to reflect years of experience, certification levels, or license classes.

### SkillPriorityNumber

- **Field API Name:** `ssot__SkillPriorityNumber__c`
- **Data Type:** DOUBLE
- **Description:** For additional skills, specify the order in which skills are dropped if after the specified timeout no agent with that skill is available. Higher priority-value skills are dropped first. Lower priority-value skills, for example 0, are dropped last.
