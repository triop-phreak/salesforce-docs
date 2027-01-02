---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59b0038f3868395c6021310219b6c7ca77ce227aba77a035a66c04089982da34
title: Goal Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-goaldefinitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goaldefinitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4a4dbed7280ee4eec105df3b496efc1b3b6ef85a286ee21f2063433e162d76e
products:
  - Data 360
---
# Goal Definition DMO

## Object Properties

**Object API Name:** `ssot__GoalDefinition__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentGoalId** has a FOREIGNKEY relationship with the [Goal Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goaldefinitiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GoalDefinitionCategory](#goaldefinitioncategory)
- [GoalDefinitionStatus](#goaldefinitionstatus)
- [GoalDefinitionType](#goaldefinitiontype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ParentGoalId](#kq_parentgoalid)
- [Name](#name)
- [ParentGoalId](#parentgoalid)
- [Scope](#scope)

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

### GoalDefinitionCategory

- **Field API Name:** `ssot__GoalDefinitionCategory__c`
- **Data Type:** TEXT
- **Description:** The category the defined goal belongs to.

### GoalDefinitionStatus

- **Field API Name:** `ssot__GoalDefinitionStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the goal definition.

### GoalDefinitionType

- **Field API Name:** `ssot__GoalDefinitionType__c`
- **Data Type:** TEXT
- **Description:** The type of the defined goal.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this GoalDefinition record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentGoalId

- **Field API Name:** `KQ_ParentGoalId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentGoalId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### ParentGoalId

- **Field API Name:** `ssot__ParentGoalId__c`
- **Data Type:** TEXT
- **Description:** The parent goal associated with this goal record.

### Scope

- **Field API Name:** `Scope__c`
- **Data Type:** TEXT
- **Description:** The effective area for a goal definition.
