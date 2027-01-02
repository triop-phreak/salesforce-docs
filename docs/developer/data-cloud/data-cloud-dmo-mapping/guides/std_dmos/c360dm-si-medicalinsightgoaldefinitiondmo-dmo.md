---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5781771c828cfca67dd997441f75a85a3229ef9f0cb653ccfbd58e54d3b9a1e
title: Medical Insight Goal Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-medicalinsightgoaldefinitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-medicalinsightgoaldefinitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7ed95d583d05609a19df0e29fc4227bdb7966a6dff028adff9a6363bc5a6c8a
products:
  - Data 360
---
# Medical Insight Goal Definition DMO

Represents the goal needed to address the medical insight.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `MedicalInsightGoalDefinition_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **GoalDefinitionId** has a FOREIGNKEY relationship with the [Goal Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goaldefinitiondmo-dmo.md) `Id` field.
- **MedicalInsightId** has a FOREIGNKEY relationship with the [Medical Insight DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-medicalinsightdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GoalDefinitionId](#goaldefinitionid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_GoalDefinitionId](#kq_goaldefinitionid)
- [KQ_Id](#kq_id)
- [KQ_MedicalInsightId](#kq_medicalinsightid)
- [MedicalInsightId](#medicalinsightid)
- [MedInsightGoalDefName](#medinsightgoaldefname)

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

### GoalDefinitionId

- **Field API Name:** `GoalDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The goal definition or objective associated with the medical insight.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the medical insight goal definition.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_GoalDefinitionId

- **Field API Name:** `KQ_GoalDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GoalDefinitionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MedicalInsightId

- **Field API Name:** `KQ_MedicalInsightId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MedicalInsightId

### MedicalInsightId

- **Field API Name:** `MedicalInsightId__c`
- **Data Type:** TEXT
- **Description:** The medical insight associated with the goal definition.

### MedInsightGoalDefName

- **Field API Name:** `MedInsightGoalDefName__c`
- **Data Type:** TEXT
- **Description:** The name of the goal definition associated with the medical insight.
