---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01a8ddd570467d41ef18ba56cd2c81245885a387f8f722847c54f6fda8583b03
title: Account Plan Objective DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-accountplanobjectivedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplanobjectivedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0cc1fa71bfe1c15866f5458b7ee84caa293067e5820da865e3c62da71b4dcf0
products:
  - Data 360
---
# Account Plan Objective DMO

Represents all strategic objectives or initiatives that a relationship team aims to pursue with a customer, facilitating focused planning and execution to enhance customer engagement and satisfaction

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AccountPlanObjective_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 252 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountPlanId** has a FOREIGNKEY relationship with the [Account Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplandmo-dmo.md) `Id` field.
- **GoalDefinitionId** has a FOREIGNKEY relationship with the [Goal Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goaldefinitiondmo-dmo.md) `Id` field.
- **ObjectiveOwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [AccountPlanId](#accountplanid)
- [ActionPlanCompletedPct](#actionplancompletedpct)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DueDate](#duedate)
- [EndDate](#enddate)
- [GoalDefinitionId](#goaldefinitionid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountPlanId](#kq_accountplanid)
- [KQ_GoalDefinitionId](#kq_goaldefinitionid)
- [KQ_Id](#kq_id)
- [KQ_ObjectiveOwnerId](#kq_objectiveownerid)
- [ObjectiveOwnerId](#objectiveownerid)
- [StartDate](#startdate)
- [Status](#status)

### AccountPlanId

- **Field API Name:** `AccountPlanId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ActionPlanCompletedPct

- **Field API Name:** `ActionPlanCompletedPct__c`
- **Data Type:** PERCENT
- **Description:** Plain number percentage value representing the action plan completed pct.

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

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** Description of this record.

### DueDate

- **Field API Name:** `DueDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the due date in the YYYY-MM-DD format.

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** Date and time when the record or activity ended.

### GoalDefinitionId

- **Field API Name:** `GoalDefinitionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountPlanId

- **Field API Name:** `KQ_AccountPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountPlanId

### KQ_GoalDefinitionId

- **Field API Name:** `KQ_GoalDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GoalDefinitionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ObjectiveOwnerId

- **Field API Name:** `KQ_ObjectiveOwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ObjectiveOwnerId

### ObjectiveOwnerId

- **Field API Name:** `ObjectiveOwnerId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** Date and time when the record or activity began.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of this record.
