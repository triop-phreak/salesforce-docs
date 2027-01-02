---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6eb20e14b486559303d6fb02912f7f11bb38297835cf62612a59e65dde87b18
title: Care Plan Template Goal DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careplantemplategoaldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplantemplategoaldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b9c9a399b08d2e5557e07f9f7893a05d5518588cbcde381655580e958afd4fc
products:
  - Data 360
---
# Care Plan Template Goal DMO

## Object Properties

**Object API Name:** `ssot__CarePlanTemplateGoal__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **GoalDefinitionId** has a FOREIGNKEY relationship with the [Goal Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goaldefinitiondmo-dmo.md) `Id` field.
- **CarePlanTemplateId** has a FOREIGNKEY relationship with the [Care Plan Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplantemplatedmo-dmo.md) `Id` field.


## Fields

- [CarePlanTemplateGoalPriority](#careplantemplategoalpriority)
- [CarePlanTemplateId](#careplantemplateid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GoalDefinitionId](#goaldefinitionid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CarePlanTemplateId](#kq_careplantemplateid)
- [KQ_GoalDefinitionId](#kq_goaldefinitionid)
- [KQ_Id](#kq_id)
- [Name](#name)

### CarePlanTemplateGoalPriority

- **Field API Name:** `ssot__CarePlanTemplateGoalPriority__c`
- **Data Type:** TEXT
- **Description:** The priority of the care plan template goal.

### CarePlanTemplateId

- **Field API Name:** `ssot__CarePlanTemplateId__c`
- **Data Type:** TEXT
- **Description:** The care plan template associated with the care plan template goal.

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

### GoalDefinitionId

- **Field API Name:** `ssot__GoalDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The goal definition associated with the service plan template goal.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CarePlanTemplateGoal record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CarePlanTemplateId

- **Field API Name:** `KQ_CarePlanTemplateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CarePlanTemplateId

### KQ_GoalDefinitionId

- **Field API Name:** `KQ_GoalDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GoalDefinitionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the care plan template goal.
