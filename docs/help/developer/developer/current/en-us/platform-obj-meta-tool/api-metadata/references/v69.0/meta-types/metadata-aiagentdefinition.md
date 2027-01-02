---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb55af223860994057c808076e2a7150d2d275854c7edaeec2cad5635c773262
title: AiAgentDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-aiagentdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-aiagentdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47bed95f160ea1c9ed1f9ca29f1d9fadc9220a06e8f0c1d41b9f5040ee762a9e
products:
  - Salesforce Platform
---

# AiAgentDefinition

Represents an Agentforce agent and the settings that apply to all its versions, such as its type and its context variables. Each version of the agent is a separate AiAgentDefinitionVersion component. For information about retrieving and deploying an Agentforce agent, see Use [Use Metadata to Move an Agent to a New Org](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-deploy-metadata.html).

The `fullName` is the agent's API name, for example, `MyAgent`. Each version of the agent is an AiAgentDefinitionVersion component named with a version number, for example `MyAgent#1` or `MyAgent#2`.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AiAgentDefinition components have the suffix `.aiAgentDefinition` and are stored in the `aiAgents` folder. For example, `aiAgents/MyAgent.aiAgentDefinition`.

## Version

Introduced in API version 68.0.

## Special Access Rules

AiAgentDefinition is available only if Agents is enabled in your org.

## Fields

### agentDescription

- **Type:** string
- **Required:** No
- **Description:** A description of the agent.

### agentDSLEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the agent is defined using Agent Script (`true`) or not (`false`). When you deploy a new agent with this field set to `true`, include the agent's AiAuthoringBundle in the deployment unless the target org already has it.

### agentType

- **Type:** GenAiAgentType (enumeration of type string)
- **Required:** No
- **Description:** The type of agent, for example, `EinsteinServiceAgent`. Required when `type` is `InternalCopilot` or `ExternalCopilot``. For `InternalCopilot` agents, you can't change this value after the agent is created.Valid values are:
- **Possible values:**
  - **AgentforceEmployeeAgent**
  - **Analytics**
  - **AppDevAgent**
  - **BankingServiceAgent**
  - **BuyerAgent**
  - **CustomAgent**
  - **EinsteinSDR**
  - **EinsteinServiceAgent**
  - **Employee**
  - **ExperienceBuilder**
  - **FieldServiceAgent**
  - **GoalBasedAgent**
  - **GuidedShoppingAgent**
  - **LightningAppBuilder**
  - **ProspectingAgent**
  - **SalesCanvasAgent**
  - **SalesDealAgent**
  - **SalesEinsteinCoach**
  - **ScaleAgent**
  - **ServicePlanner**
  - **Setup**
  - **ShopperAgent**
  - **ThirdPartyA2AAgent**

### botUser

- **Type:** string
- **Required:** No
- **Description:** The username of the user that the agent runs as. Use the username, not the user's name or ID. The user must be an active standard user with access to the agent. Not supported when `agentType` is `Employee` or `AgentforceEmployeeAgent`.

### contextVariables

- **Type:** [ConversationContextVariable[]](#conversationcontextvariable-type)
- **Required:** No
- **Description:** The context variables that store data available to the agent during a conversation.

### logPrivateConversationData

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether private conversation data is logged (`true`) or not (`false`).

### richContentEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the agent supports rich content in its responses (`true`) or not (`false`).

### type

- **Type:** BotType (enumeration of type string)
- **Required:** No
- **Description:** The configuration type of the agent. Always set this field. If you omit this field when you create an agent, the agent gets type `Bot` and is retrieved as a Bot component, not an AiAgentDefinition component. You can't change the type after the agent is created.
- **Possible values:**
  - **AgentforceOrchestrator**
  - **Bot**
  - **ExternalCopilot** — An external-facing agent. For example, an Agentforce Service agent.
  - **InternalCopilot** — An internal-facing agent. For example, an Agentforce Employee agent.

## ConversationContextVariable Type

Represents the context variable that stores data available to the agent during a conversation.

### Fields

#### contextVariableMappings

- **Type:** [ConversationContextVariableMapping[]](#conversationcontextvariablemapping-type)
- **Required:** No
- **Description:** The mappings that associate the context variable with a source field.

#### dataType

- **Type:** ConversationDataType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.
- **Possible values:**
  - **Boolean**
  - **Currency**
  - **Date**
  - **DateTime**
  - **Id**
  - **Object**
  - **Number**
  - **Text**

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this context variable. This value may be used by the Agentforce planner service.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

This name can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

#### includeInPrompt

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the context variable is injected into the prompt sent to the Agentforce model (`true`) or not (`false`).

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Label that identifies a context variable throughout the Salesforce user interface.

#### SObjectType

- **Type:** string
- **Required:** No
- **Description:** Specifies the SObjectType of the ID stored in the context variable.

## ConversationContextVariableMapping Type

Represents the variable that associates the context variable with a source field.

### Fields

#### fieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the field mapped to the context variable.

#### messageType

- **Type:** MessageType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The type of message that the mapping applies to.
- **Possible values:**
  - **Alexa**
  - **AppleBusinessChat**
  - **Custom**
  - **Email**
  - **EmbeddedMessaging**
  - **Facebook**
  - **GoogleChat**
  - **GoogleHome**
  - **InternalCopilot**
  - **Line**
  - **MsCopilot**
  - **Omega**
  - **Phone**
  - **PstnVoice**
  - **Rcs**
  - **SipVoice**
  - **Slack**
  - **Text**
  - **Voice**
  - **VoiceIntegrationPilot**
  - **WebChat**
  - **WeChat**
  - **WhatsApp**
  - **WhatsAppVoice**

#### SObjectType

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Specifies the SObjectType of the ID used in the context variable mapping.

## Declarative Metadata Sample Definition

Here's an example of an AiAgentDefinition component.

```
<?xml version="1.0" encoding="UTF-8"?>
<AiAgentDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
    <agentDSLEnabled>true</agentDSLEnabled>
    <agentDescription>Answers common customer questions and escalates complex issues.</agentDescription>
    <agentType>EinsteinServiceAgent</agentType>
    <botUser>myagent.user@example.com</botUser>
    <contextVariables>
        <contextVariableMappings>
            <SObjectType>MessagingSession</SObjectType>
            <fieldName>MessagingSession.ChannelType</fieldName>
            <messageType>EmbeddedMessaging</messageType>
        </contextVariableMappings>
        <dataType>Text</dataType>
        <description>The channel the customer is messaging from.</description>
        <developerName>ChannelType</developerName>
        <includeInPrompt>false</includeInPrompt>
        <label>Channel Type</label>
    </contextVariables>
    <logPrivateConversationData>false</logPrivateConversationData>
    <richContentEnabled>true</richContentEnabled>
    <type>ExternalCopilot</type>
</AiAgentDefinition>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

