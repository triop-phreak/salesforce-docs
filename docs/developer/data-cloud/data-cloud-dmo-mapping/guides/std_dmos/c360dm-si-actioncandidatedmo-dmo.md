---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0c5ec321180d274a404238586f1bf45f1312a55d9357d8f39347546fa42bd60
title: Action Candidate DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-actioncandidatedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actioncandidatedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbd57c918d45d073ff6445c2bf6ae77002a602074325af23bf2bd253056777cd
products:
  - Data 360
---
# Action Candidate DMO

Represents an action candidate that can be evaluated and recommended, such as a Unified Catalog service catalog item or an agent action.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ActionCandidate_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Fields

- [ActionCandidateName](#actioncandidatename)
- [AgentType](#agenttype)
- [BotDefinitionIdentifier](#botdefinitionidentifier)
- [BotType](#bottype)
- [BotVersionIdentifier](#botversionidentifier)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [MetadataText](#metadatatext)
- [PlannerIdentifier](#planneridentifier)
- [PluginIdentifier](#pluginidentifier)
- [TemplateName](#templatename)
- [Type](#type)
- [UsageType](#usagetype)

### ActionCandidateName

- **Field API Name:** `ActionCandidateName__c`
- **Data Type:** TEXT
- **Description:** The name of the action candidate.

### AgentType

- **Field API Name:** `AgentType__c`
- **Data Type:** TEXT
- **Description:** The type of agent associated with the action candidate.

### BotDefinitionIdentifier

- **Field API Name:** `BotDefinitionIdentifier__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the bot definition associated with the action candidate.

### BotType

- **Field API Name:** `BotType__c`
- **Data Type:** TEXT
- **Description:** The type of bot associated with the action candidate.

### BotVersionIdentifier

- **Field API Name:** `BotVersionIdentifier__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the bot version associated with the action candidate.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** The Data Cloud system-assigned record currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** The Data Cloud data source that produced this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** The Data Cloud data source object that produced this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** A description of the action represented by the action candidate.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the action candidate.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** The Data Cloud internal organization identifier this record belongs to.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the action candidate is active and available for evaluation.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MetadataText

- **Field API Name:** `MetadataText__c`
- **Data Type:** TEXT
- **Description:** Information used to ground the evaluation and recommendation of the action candidate.

### PlannerIdentifier

- **Field API Name:** `PlannerIdentifier__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the planner associated with the action candidate.

### PluginIdentifier

- **Field API Name:** `PluginIdentifier__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the plugin associated with the action candidate.

### TemplateName

- **Field API Name:** `TemplateName__c`
- **Data Type:** TEXT
- **Description:** The name of the action template associated with the action candidate.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The type of action represented by the action candidate.

### UsageType

- **Field API Name:** `UsageType__c`
- **Data Type:** TEXT
- **Description:** Business use case of the action candidate.
