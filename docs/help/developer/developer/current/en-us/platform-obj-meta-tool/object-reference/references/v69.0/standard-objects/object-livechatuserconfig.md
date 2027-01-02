---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1170ed511952e3979219ac21cc853e9b286e8273fba608823c859bcc52b7fabf
title: LiveChatUserConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-livechatuserconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatuserconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00f5248f4f99ecd30bcf133a150d4836328baef864b87607967736bef08597ad
products:
  - Salesforce Platform
---
# LiveChatUserConfig

Represents a setting that controls the console settings for Chat users.

## Version

Introduced in API version 24.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- As of Summer ’20 and later, only authenticated internal and external users can access this object.

## Fields

### AutoGreeting

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The text that is automatically sent from an agent to a visitor when a chat session starts.

### Capacity

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Limits the amount of active chat sessions an agent can engage in.

### CriticalWaitTime

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 29.0
- **Description:** The amount of time before a chat flashes to alert an agent to answer it.

### CustomAgentName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 29.0
- **Description:** The custom name of the agent associated with the Live Agent configuration.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### HasCrmChatlet

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### HasDetailsChatlet

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### HasHistoryChatlet

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### HasKnowledgeChatlet

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### HasLivetrackChatlet

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### HasLogoutSound

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Determines whether a sound plays when an agent logs out of the console.

### HasMapChatlet

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### HasNotifications

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 25.0
- **Description:** Determines whether desktop notifications are enabled for the configuration.

### HasQueueChatlet

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### HasRequestSound

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Determines whether a sound plays when a chat request comes in.

### HasSneakPeek

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Determines whether an agent sees a real-time preview of the messages typed by a visitor.

### HasTransferConferenceGreeting

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 53.0
- **Description:** Determines whether to enable sending an autogreeting when you transfer to another agent or invite an agent to a conference chat.

The default value is `false`.

### IsAutoAwayOnDecline

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 26.0
- **Description:** Determines whether agents’ status is automatically changed to Away when they decline a chat request.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the configuration.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the configuration.

### OptionsHasAgentFileTransfer

- **Type:** boolean
- **Properties:** Create, Filter
- **Introduced:** API version 31.0
- **Description:** Determines whether agents can initiate a file transfer from a chat customer.

### OptionsHasAgentSneakPeek

- **Type:** boolean
- **Properties:** Create, Filter
- **Introduced:** API version 29.0
- **Description:** Determines whether Sneak Peek is enabled for agents.

### OptionsHasAssistanceFlag

- **Type:** boolean
- **Properties:** Create, Filter
- **Introduced:** API version 29.0
- **Description:** Determines whether assistance flags are enabled for agents.

### OptionsHasChatConferencing

- **Type:** boolean
- **Properties:** Create, Filter
- **Introduced:** API version 34.0
- **Description:** Determines whether agents can invite other agents into a customer chat.

### OptionsHasChatMonitoring

- **Type:** boolean
- **Properties:** Create, Filter
- **Introduced:** API version 29.0
- **Description:** Determines whether supervisors can view agents’ ongoing chats.

### OptionsHasChatTransfer

- **Type:** boolean

### OptionsHasChatTransferToAgent

- **Type:** boolean
- **Properties:** Create, Filter
- **Introduced:** API version 36.0
- **Description:** Specifies whether an agent can transfer a chat directly to another agent.

### OptionsHasChatTransferToButton

- **Type:** boolean
- **Properties:** Create, Filter
- **Introduced:** API version 36.0
- **Description:** Specifies whether an agent can transfer a chat to an agent assigned to a particular chat button.

### OptionsHasChatTransferToSkill

- **Type:** boolean
- **Properties:** Create, Filter
- **Introduced:** API version 36.0
- **Description:** Specifies whether an agent can transfer a chat to agents assigned to a particular skill.

### OptionsHasTransferConferenceGreeting

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 53.0
- **Description:** Specifies whether an agent can transfer a chat to an autogreeting or conference greeting.

### OptionsHasVisitorBlocking

- **Type:** boolean
- **Properties:** Create, Filter
- **Introduced:** API version 34.0
- **Description:** Determines whether an agent can block IP addresses of troublesome visitors.

### OptionsHasWhisperMessage

- **Type:** boolean
- **Properties:** Create, Filter
- **Introduced:** API version 29.0
- **Description:** Determines whether supervisors can send private messages to agents within an agent’s chat with a customer.

### OptionsIsAutoAwayOnPushTimeout

- **Type:** boolean
- **Properties:** Create, Filter
- **Introduced:** API version 34.0
- **Description:** Determines whether an agent’s status automatically changes to Away if the agent doesn’t respond to a chat request within the specified push time-out limit.

### SupervisorDefaultAgentStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 29.0
- **Description:** The default agent status by which to filter agents in the Agent Status list in the supervisor panel.

### SupervisorDefaultButtonId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 29.0
- **Description:** The default button ID by which to filter agents in the Agent Status list in the supervisor panel.
- **Relationship name:** SupervisorDefaultButton
- **Relationship type:** relationship
- **Refers to:** [LiveChatButton](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatbutton.html)

### SupervisorDefaultSkillId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 29.0
- **Description:** The default skill ID by which to filter agents in the Agent Status list in the supervisor panel.
- **Relationship name:** SupervisorDefaultSkill
- **Relationship type:** relationship
- **Refers to:** [Skill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skill.html)

## Usage

Use this object to query and manage agent configurations in Chat.

