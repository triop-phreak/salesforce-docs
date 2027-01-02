---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5232ae84fbe274c3851b24758f9b5cb45877edefa89726287d700a985129043
title: LiveChatAgentConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-livechatagentconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-livechatagentconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0452574e0044c303a6ffadf5fd931d8ffb80972a67731697bbc33a8defb7dd7
products:
  - Salesforce Platform
---
# LiveChatAgentConfig

Represents the configuration of an organization’s Chat deployment, such as how many chats can be assigned to an agent and whether chat sounds are enabled.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

LiveChatAgentConfig configurations are referenced in the `<developer_name>.liveChatAgentConfig` file in the `liveChatAgentConfigs` directory.

## Version

Introduced in API version 28.0.

## Fields

### assignments

- **Type:** [AgentConfigAssignments](#agentconfigassignments-type)
- **Required:** No
- **Description:** Specifies how agent configurations are assigned to Chat users. Agent configurations can be assigned to sets of users or sets of profiles.

### autoGreeting

- **Type:** string
- **Required:** No
- **Description:** Specifies the greeting that displays when a customer begins a chat with an agent.

### capacity

- **Type:** int
- **Required:** No
- **Description:** Specifies the maximum number of chats in which an agent can be engaged at a time.

### criticalWaitTime

- **Type:** int
- **Required:** No
- **Description:** Specifies the number of seconds an agent can wait to answer an engaged chat before the chat tab flashes to alert the agent to answer it.

### customAgentName

- **Type:** string
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** Specifies the custom name for an agent, if one has been set.

### disableTransferConferenceGreeting

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Indicates whether the greeting is disabled for agents during chat transfer and chat conferencing (`true`) or not (`false`).

### enableAgentFileTransfer

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 31.0
- **Description:** Indicates whether file transfer is enabled for agents (`true`) or not (`false`).

### enableAgentSneakPeek

- **Type:** boolean
- **Required:** No
- **Description:** Specifies whether a supervisor can see the content of an agent’s message before they send it to a customer (`true`) or not (`false`).

### enableAssistanceFlag

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 35.0
- **Description:** Indicates whether agents can raise an assistance flag to notify a supervisor that they need help.

### enableAutoAwayOnDecline

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether an agent appears as “away” (`true`) or not (`false`) when an agent declines a chat with a customer.

### enableAutoAwayOnPushTimeout

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 34.0
- **Description:** Indicates whether an agent appears as “away” (`true`) or not (`false`) when a chat request that's been pushed to the agent times out.

### enableChatConferencing

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 34.0
- **Description:** Indicates whether chat conferencing is enabled for agents (`true`) or not (`false`).

### enableChatMonitoring

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** Indicates whether chat monitoring is enabled for support supervisors (`true`) or not (`false`).

### enableChatTransferToAgent

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 36.0
- **Description:** Indicates whether agents can transfer a chat to another agent (`true`) or not (`false`).

### enableChatTransferToButton

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 36.0
- **Description:** Indicates whether agents can transfer a chat to a button (`true`) or not (`false`).

### enableChatTransferToSkill

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 36.0
- **Description:** Indicates whether agents can transfer a chat to a skill group (`true`) or not (`false`).

### enableLogoutSound

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a sound plays (`true`) or not (`false`) when an agent logs out of Chat.

### enableNotifications

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether notifications of incoming chats appear for agents (`true`) or not (`false`).

### enableRequestSound

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a sound plays (`true`) or not (`false`) when a customer requests to chat with an agent.

### enableSneakPeek

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** Indicates whether previews of customers’ messages are displayed as customers type (`true`) or not (`false`) in the agent’s Chat window.

### enableVisitorBlocking

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 34.0
- **Description:** Indicates whether an agent can block a visitor by IP address (`true`) or not (`false`).

### enableWhisperMessage

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** Indicates whether support supervisors can send whisper messages to agents during a chat (`true`) or not (`false`).

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the name of the configuration for agents’ default chat settings.

### supervisorDefaultAgentStatusFilter

- **Type:** SupervisorAgentStatusFilter (enumeration of type string)
- **Required:** No
- **Description:** Specifies the Chat status for filtering the Agent Status list in the Supervisor Panel.

Available in API version 29.0 and later.
- **Possible values:**
  - **Online**
  - **Away**
  - **Offline**

### supervisorDefaultButtonFilter

- **Type:** string
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** Specifies the default button for filtering the Agent Status list in the Supervisor Panel.

### supervisorDefaultSkillFilter

- **Type:** string
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** Specifies the default skill for filtering the Agent Status list in the Supervisor Panel.

### supervisorSkills

- **Type:** [SupervisorAgentConfigSkills](#supervisoragentconfigskills-type)
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** Specifies the list of agent skills that are assigned to a supervisor, as specified in their assigned Chat configuration.

### transferableButtons

- **Type:** [AgentConfigButtons](#agentconfigbuttons-type)
- **Required:** No
- **Introduced:** API version 31.0
- **Description:** Specifies the list of chat buttons that agents can transfer chats to.

### transferableSkills

- **Type:** [AgentConfigSkills](#agentconfigskills-type)
- **Required:** No
- **Introduced:** API version 31.0
- **Description:** Specifies the list of skill groups that agents can transfer chats to.

## AgentConfigAssignments Type

Represents the assignments of an organization’s profiles and users to a Chat configuration.

### Fields

#### profiles

- **Type:** [AgentConfigProfileAssignments](#agentconfigprofileassignments-type)
- **Required:** No
- **Description:** Specifies the profiles that are associated with a specific agent configuration.

#### users

- **Type:** [AgentConfigUserAssignments](#agentconfiguserassignments-type)
- **Required:** No
- **Description:** Specifies the users that are associated with a specific agent configuration.

## AgentConfigButtons Type

Represents the chat buttons that agents who are associated with the Chat configuration can transfer chats to.

### Fields

#### button

- **Type:** string[]
- **Required:** No
- **Description:** Specifies the chat buttons that agents can transfer chats to.

## AgentConfigProfileAssignments Type

Represents the profiles associated with a specific Chat configuration.

### Fields

#### profile

- **Type:** string[]
- **Required:** No
- **Description:** Specifies the custom name of the profile associated with a specific agent configuration.

## AgentConfigSkills Type

Represents the skill groups that agents who are associated with the Chat configuration can transfer chats to.

### Fields

#### skill

- **Type:** string[]
- **Required:** No
- **Description:** Specifies the skill groups that agents can transfer chats to.

## AgentConfigUserAssignments Type

Represents the users associated with a specific Chat configuration.

### Fields

#### user

- **Type:** string[]
- **Required:** No
- **Description:** Specifies the username of the user associated with a specific agent configuration.

## SupervisorAgentConfigSkills Type

Represents the agent skills associated with a supervisor’s Chat configuration. Available in API version 29.0 and later.

### Fields

#### skill

- **Type:** string[]
- **Required:** No
- **Description:** Specifies the agent skills available for filtering the Agent Status list in the Supervisor Panel.

## Declarative Metadata Sample Definition

This is a sample of a `liveChatAgentConfig` file.

```
<?xml version="1.0" encoding="UTF-8"?>
<LiveChatAgentConfig xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>My Agent Configuration 1</label>
    <autoGreeting>Hi, how can I help you?</autoGreeting>
    <capacity>5</capacity>
    <enableAutoAwayOnDecline>true</enableAutoAwayOnDecline>
    <enableLogoutSound>true</enableLogoutSound>
    <enableNotifications>true</enableNotifications>
    <enableRequestSound>true</enableRequestSound>
    <enableSneakPeek>true</enableSneakPeek>
    <enableWhisperMessage>true</enableWhisperMessage>
    <assignments>
        <profiles>
            <profile>standard</profile>
        </profiles>
        <users>
            <user>jdoe@acme.com</user>
        </users>
    </assignments>
</LiveChatAgentConfig>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

