---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a7d026343fd0228c0d6b23e0b7d96c222152cd5859a559486bb8df690ce8cb0
title: Conv Billing Outcome Ptcp Agent DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-convbillingoutcomeptcpagentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-convbillingoutcomeptcpagentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6eb231a11590a852c56436c749e7e9a382713fff98fd6a9a58d4a537181cf4e2
products:
  - Data 360
---
# Conv Billing Outcome Ptcp Agent DMO

Associates the agents (for example, a Bot or an AI Agent) that participated in a conversation with the related Conversation Billing Outcome. A Conversation Billing Outcome can have many agent records.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ConvBillingOutcomePtcpAgent_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ConversationBillingOutcomeId** has a FOREIGNKEY relationship with the [Conversation Billing Outcome DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-conversationbillingoutcomedmo-dmo.md) `ConversationBillingOutcomeId` field.
- **BotId** has a FOREIGNKEY relationship with the [Bot DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-botdmo-dmo.md) `Id` field.


## Fields

- [BotId](#botid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConversationBillingOutcomeId](#conversationbillingoutcomeid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)

### BotId

- **Field API Name:** `BotId__c`
- **Data Type:** TEXT
- **Description:** The id of the Bot agent that participated in the conversation.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConversationBillingOutcomeId

- **Field API Name:** `ConversationBillingOutcomeId__c`
- **Data Type:** TEXT
- **Description:** The id of the Conversation Billing Outcome that this agent record is associated with.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when this participant-agent record was created. Used as the event time (event date) for this Engagement-category data stream.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for the conversation billing outcome agent.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
