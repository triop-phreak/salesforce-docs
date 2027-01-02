---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94236c1b485749f9bf4346eae6bf2fa43238af30553e5c9aded70a4f10d67f2c
title: Agent Work DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-agentworkdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-agentworkdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f16127afca1aab54d83082e23f630725519117ca2f79111c1f95919c0c944307
products:
  - Data 360
---
# Agent Work DMO

## Object Properties

**Object API Name:** `ssot__AgentWork__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelatedToId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **UserGroupId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **BotlId** has a FOREIGNKEY relationship with the [Bot DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-botdmo-dmo.md) `Id` field.
- **UserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [AcceptDateTime](#acceptdatetime)
- [ActiveTimeSeconds](#activetimeseconds)
- [AftConvWorkActualTime](#aftconvworkactualtime)
- [AftConvWorkExtensionCount](#aftconvworkextensioncount)
- [AgentWorkRoutingType](#agentworkroutingtype)
- [AgentWorkStatus](#agentworkstatus)
- [BotlId](#botlid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CloseDateTime](#closedatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [HandleTimeSeconds](#handletimeseconds)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BotlId](#kq_botlid)
- [KQ_Id](#kq_id)
- [KQ_RelatedToId](#kq_relatedtoid)
- [KQ_UserGroupId](#kq_usergroupid)
- [KQ_UserId](#kq_userid)
- [Name](#name)
- [PreferredUserId](#preferreduserid)
- [RelatedToId](#relatedtoid)
- [RelatedToObject](#relatedtoobject)
- [RequestDateTime](#requestdatetime)
- [SpeedToAnswerSeconds](#speedtoanswerseconds)
- [UserGroupId](#usergroupid)
- [UserId](#userid)

### AcceptDateTime

- **Field API Name:** `ssot__AcceptDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the Agent Work was accepted.

### ActiveTimeSeconds

- **Field API Name:** `ssot__ActiveTimeSeconds__c`
- **Data Type:** DOUBLE
- **Description:** The amount of time an agent is actively working on a work item in their console. Active time is tracked only for tasks routed using the tab-based capacity model and only when the work tab is open and in focus in the console. If the agent switches console tabs, the time spent on the other tabs isn't counted. Active time continues to count if you switch to a new browser tab or window. Active time stops when the agent closes the work item or the after conversation work time ends, whichever happens first.

### AftConvWorkActualTime

- **Field API Name:** `ssot__AftConvWorkActualTime__c`
- **Data Type:** DOUBLE
- **Description:** The number of seconds an agent spent on After Conversation Work (ACW) after customer contact ended.

### AftConvWorkExtensionCount

- **Field API Name:** `ssot__AftConvWorkExtensionCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of times an agent extended the After Conversation Work (ACW) timer.

### AgentWorkRoutingType

- **Field API Name:** `ssot__AgentWorkRoutingType__c`
- **Data Type:** TEXT
- **Description:** The type of Omni-Channel routing. Possible values are: - QueueBased - SkillsBased Maximum size is 15 characters.

### AgentWorkStatus

- **Field API Name:** `ssot__AgentWorkStatus__c`
- **Data Type:** TEXT
- **Description:** The working status of the work item. Possible values are: - Assigned – The item is assigned to the agent but hasn’t been opened. - Canceled – The item no longer needs to be routed. For example: a chat visitor cancels their Omni-Channel routed chat request before it reaches an agent. - Closed – The item is closed. - Declined – The item was assigned to the agent but the agent explicitly declined it. - DeclinedOnPushTimeout – The item was declined because push time-out is enabled and the item request timed out with the agent. - Opened – The agent opened the item. - Transferred–The item was transferred from an agent to another agent, queue, or skill. - Unavailable – The item was assigned to the agent but the agent became unavailable (went offline or lost connection). Maximum size is 15 characters.

### BotlId

- **Field API Name:** `ssot__BotlId__c`
- **Data Type:** TEXT
- **Description:** The ID of the associated bot for the Agent Work.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CloseDateTime

- **Field API Name:** `ssot__CloseDateTime__c`
- **Data Type:** DATETIME
- **Description:** Indicates when the work item was closed.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** A description of the Agent Work.

### HandleTimeSeconds

- **Field API Name:** `ssot__HandleTimeSeconds__c`
- **Data Type:** DOUBLE
- **Description:** The amount of time an agent had the work item open. This is calculated by CloseDateTime minus AcceptedDateTime. Handle time stops when the agent closes the work item or the after conversation work time ends, whichever happens first.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for the AgentWork record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BotlId

- **Field API Name:** `KQ_BotlId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BotlId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedToId

- **Field API Name:** `KQ_RelatedToId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedToId

### KQ_UserGroupId

- **Field API Name:** `KQ_UserGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UserGroupId

### KQ_UserId

- **Field API Name:** `KQ_UserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UserId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** An automatically generated ID number that identifies the record.

### PreferredUserId

- **Field API Name:** `ssot__PreferredUserId__c`
- **Data Type:** TEXT
- **Description:** The ID of the preferred user to handle the work. This field is a relationship field. This field is available in API v46.0 and later.

### RelatedToId

- **Field API Name:** `ssot__RelatedToId__c`
- **Data Type:** TEXT
- **Description:** The ID of the object that’s routed to the agent through Omni-Channel. This field is a polymorphic relationship field. Maximum size is 15 characters.

### RelatedToObject

- **Field API Name:** `ssot__RelatedToObject__c`
- **Data Type:** TEXT
- **Description:** The name of the related object for the Agent Work.

### RequestDateTime

- **Field API Name:** `ssot__RequestDateTime__c`
- **Data Type:** DATETIME
- **Description:** Indicates when the work was requested.

### SpeedToAnswerSeconds

- **Field API Name:** `ssot__SpeedToAnswerSeconds__c`
- **Data Type:** DOUBLE
- **Description:** The amount of time between when the work was requested and when an agent accepted it.

### UserGroupId

- **Field API Name:** `ssot__UserGroupId__c`
- **Data Type:** TEXT
- **Description:** The ID of the queue that the work assignment was originally routed to. This is a One to One (1:1) relationship field. AgentWorks is the relationship name and User Group is the referenced object. Maximum size is 15 characters.

### UserId

- **Field API Name:** `ssot__UserId__c`
- **Data Type:** TEXT
- **Description:** The ID of the user that the work item was assigned to. This field is a relationship field.
