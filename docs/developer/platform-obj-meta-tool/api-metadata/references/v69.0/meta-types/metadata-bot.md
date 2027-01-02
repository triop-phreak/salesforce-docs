---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b95838348f02fde0eea47d8c0826205121e7d587de0c4ae0618ed66011f17ad4
title: Bot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-bot.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-bot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d62b4e8dd228687fffae891afc6076eba03ad32adb882a7a97c1f728537d86b7
products:
  - Salesforce Platform
---

# Bot

Represents a definition of an Einstein Bot configuration that can have one or more versions. Only one version can be active.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Bot components have the suffix `.bot` and are stored in the `bots` folder.

## Version

Introduced in API version 43.0.

## Special Access Rules

Bot is available only if Chat and Einstein Bots are enabled in your org.

Bot metadata deployment and retrieval are not supported for Lead Nurturing and Sales Coach Agents.

## Fields

### agentDSLEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for internal use.

### agentTemplate

- **Type:** string
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** If this Bot represents an agent, this field represents the name of the agent template used to create it.

### agentType

- **Type:** GenAiAgentType
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Specifies the agent type for this agent. For example, `AgentforceServiceAgent`.

### botMlDomain

- **Type:** [LocalMlDomain](#localmldomain-type)
- **Required:** No
- **Introduced:** API version 44.0
- **Description:** Represents the Einstein intent set that groups intents, entities, and variables associated with a bot. All Einstein Bot versions under the same bot now share an intent set.

### botSource

- **Type:** BotSourceType (enumeration of type string)
- **Required:** No

### botUser

- **Type:** string
- **Required:** No
- **Introduced:** API version 46.0
- **Description:** Specifies the username of the user account, not the first and last name or the user ID.

### botVersions

- **Type:** [BotVersion[]](./metadata-botversion.md)
- **Required:** No
- **Description:** Represents the configuration details for a specific Einstein Bots version, including dialogs, intents, entities, and variables.

### contextVariables

- **Type:** [ConversationContextVariable[]](#conversationcontextvariable-type)
- **Required:** No
- **Description:** Represents the context variables that enable your bot to gather customer information regardless of channel. Available in API 45.0 and later.

### conversationChannelProviders

- **Type:** [ConversationDefinitionChannelProvider[]](#conversationdefinitionchannelprovider-type)
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** Represents a list of the conversation channels linked to the bot.

### defaultOutboundFlow

- **Type:** string
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** Specifies a fallback escalation behavior if the primary agent escalation behavior is not available. For example, Agentforce Service Agents can route conversations to human service reps.

### description

- **Type:** string
- **Required:** No
- **Description:** A description of the bot.

### label

- **Type:** string
- **Required:** No
- **Description:** Label that identifies the bot throughout the Salesforce user interface.

### logPrivateConversationData

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Specifies whether to log customer inputs as part of conversation data (`true`) or not (`false`).

### pageContextVariables

- **Type:** [PageContextVariable[]](#pagecontextvariable-type)
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Provides page-level context variables for the bot.

### richContentEnabled

- **Type:** boolean
- **Required:** No

### sessionTimeout

- **Type:** int
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** Represents the maximum amount of minutes that a bot session can be idle.

### type

- **Type:** BotType (enumeration of type string)
- **Required:** No
- **Description:** Required. The default value is `Bot`. This field represents the configuration type of the bot.
- **Possible values:**
  - **Bot** — Default Einstein Bot configuration.
  - **ExternalCopilot** — An external-facing agent. For example, an Agentforce Service agent.
  - **InternalCopilot** — An internal-facing agent. For example, an Agentforce Employee agent.

## BotDialog Type

### Fields

#### botDialogGroup

- **Type:** string
- **Required:** No

#### botSteps

- **Type:** [BotStep[]](./metadata-botversion.md#botstep-type)
- **Required:** No

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** The unique developer name of this component. Used as an API reference and must follow Salesforce identifier rules.

#### isPlaceholderDialog

- **Type:** boolean
- **Required:** No

#### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

#### mlIntent

- **Type:** string
- **Required:** No

#### mlIntentTrainingEnabled

- **Type:** boolean
- **Required:** No

#### showInFooterMenu

- **Type:** boolean
- **Required:** No

## ConversationContextVariable Type

A context variable local to the current bot version.

### Version

Introduced in API version 45.0.

### Fields

#### contextVariableMappings

- **Type:** [ConversationContextVariableMapping[]](#conversationcontextvariablemapping-type)
- **Required:** No
- **Description:** Represents the mapping between a context variable, channel type, and sObject field.

#### dataType

- **Type:** ConversationDataType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Represents the data type of the context variable.
- **Possible values:**
  - **Text**
  - **Number**
  - **Boolean**
  - **Object**
  - **Date**
  - **DateTime**
  - **Currency**
  - **Id**

#### description

- **Type:** string
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** A description of this variable. This value may be used by the Agentforce planner service.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Represents the name of the context variable. Can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

#### includeInPrompt

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Indicates whether the variable is injected into the prompt sent to the Agentforce model. If `true`, the variable appears in the **Included Fields** section of the UI.

**note:** The default variables `Id` , `EndUserId` , and `EndUserLanguage` always appear in the Included Fields section of the UI, regardless of their value of `includeInPrompt` . We recommend that you don't change the value of `includeInPrompt` for these default variables, as changing the value can prevent your agent from accessing important session data.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. A label that identifies the context variable throughout the Salesforce user interface.

#### SObjectType

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Valid values are: BotDefinition Queue
- **Possible values:**
  - **BotDefinition**
  - **Queue**

## ConversationContextVariableMapping Type

Represents the mapping between a context variable, channel type, and sObject field.

### Fields

#### fieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The API name of an SObject field to be used as part of the mapping.

#### messageType

- **Type:** MessageType (enumeration of type string)
- **Required:** Yes
- **Introduced:** API version 50.0
- **Description:** Required. Represents the message channel.
- **Possible values:**
  - **Alexa**
  - **AppleBusinessChat** — Messages sent in enhanced Apple Messages for Business channels.
  - **Email**
  - **EmbeddedMessaging** — Messages sent in Messaging for In-App and Web channels. Available in API version 50.0 and later.
  - **Facebook**
  - **GoogleChat** — Available in API version 68.0 and later.
  - **GoogleHome**
  - **InternalCopilot**
  - **Line**
  - **MsCopilot**
  - **Omega**
  - **Phone**
  - **PstnVoice**
  - **Rcs**
  - **SipVoice**
  - **Slack** — Available in API version 68.0 and later.
  - **Text**
  - **VoiceIntegrationPilot**
  - **WeChat**
  - **WebChat**
  - **WhatsApp**
  - **WhatsAppVoice**

#### SObjectType

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. SObject type for the field property defined as part of the mapping.
- **Possible values:**
  - **LiveChatTranscript**
  - **MessagingEndUser**
  - **MessagingSession**

## ConversationDefinitionChannelProvider Type

The developer name of a conversation channel linked to the bot. **note:** To add, edit, or remove a messaging channel, you must use the UI. If you deploy a bot with messaging channel providers, those providers aren’t visible in Metadata API.

### Version

Introduced in API version 51.0.

**note:** To add, edit, or remove a messaging channel, you must use the UI. If you deploy a bot with messaging channel providers, those providers aren’t visible in Metadata API.

### Fields

#### agentRequired

- **Type:** boolean
- **Required:** No
- **Description:** Specifies whether an agent must be online for the bot to be active (`true`) or not (`false`) The default is `false`.

#### chatButtonName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The developer name of a LiveChatButton metadata component.

## ConversationVariable Type

### Fields

#### collectionType

- **Type:** ConversationVariableCollectionType (enumeration of type string)
- **Required:** No

#### dataType

- **Type:** ConversationDataType (enumeration of type string)
- **Required:** Yes

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** The unique developer name of this component. Used as an API reference and must follow Salesforce identifier rules.

#### includeInPrompt

- **Type:** boolean
- **Required:** No

#### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

#### SObjectType

- **Type:** string
- **Required:** No

#### visibility

- **Type:** ConversationVariableVisibilityType (enumeration of type string)
- **Required:** No

## LocalMlDomain Type

An Einstein Intent Set local to the current bot version.

### Fields

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Label that represents an Einstein Intent Set local to the current bot version throughout the Salesforce user interface.

#### mlIntents

- **Type:** [MlIntent[]](./metadata-mldomain.md#mlintent-type)
- **Required:** No
- **Description:** List of intents associated with this local intent set.

#### mlSlotClasses

- **Type:** [MlSlotClass[]](./metadata-mldomain.md#mlslotclass-type)
- **Required:** No
- **Description:** List of entities associated with this local intent set.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. This unique name prevents conflicts with other local Einstein Intent Sets. This name can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

## PageContextVariable Type

A page-level context variable used by the bot.

### Version

Introduced in API version 64.0.

### Fields

#### dataType

- **Type:** ConversationDataType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Represents the data type of the page context variable.
- **Possible values:**
  - **Text**
  - **Number**
  - **Boolean**
  - **Object**
  - **Date**
  - **DateTime**
  - **Currency**
  - **Id**

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of the page context variable.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Represents the unique API name of the page context variable. Can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. A label that identifies the page context variable throughout the Salesforce user interface.

#### SObjectType

- **Type:** string
- **Required:** No
- **Description:** Specifies the sObject type associated with this page context variable.

## SynonymGroup Type

Represents a group of synonymous words or phrases.

### Fields

#### languages

- **Type:** Language (enumeration of type string)[]
- **Required:** No

#### terms

- **Type:** string[]
- **Required:** No

## WelcomeRecommendation Type

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### staticUtterance

- **Type:** string
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a Bot. This example has been trimmed to make it easier to read.

```
<?xml version="1.0" encoding="UTF-8"?>
<Bot xmlns="http://soap.sforce.com/2006/04/metadata">
    <botMlDomain>
        <label>Astros Pizza</label>
        <mlIntents>
            <developerName>New_Order</developerName>
            <label>New Order</label>
            <mlIntentUtterances>
                <utterance>Today is pie day so I want pie</utterance>
            </mlIntentUtterances>
        </mlIntents>
        <mlSlotClasses>
            <developerName>Size</developerName>
            <extractionType>Value</extractionType>
            <label>Size</label>
            <mlSlotClassValues>
                <synonymGroup>
                    <languages>en_US</languages>
                    <terms>Big</terms>
                    <terms>Extra Large</terms>
                    <terms>X-Large</terms>
                    <terms>Grande</terms>
                    <terms>Huge</terms>
                </synonymGroup>
                <value>Large</value>
            </mlSlotClassValues>
        </mlSlotClasses>
        <name>Astros_Pizza_ld1</name>
    </botMlDomain>
    <botVersions>
        <fullName>v1</fullName>
        <botDialogGroups>
            <developerName>Order_Management</developerName>
            <label>Order Management</label>
        </botDialogGroups>
        <botDialogs>
            <botDialogGroup>Order_Management</botDialogGroup>
            <botSteps>
                <botMessages>
                    <message>🍕🍕🍕Pizza Time! 🍕🍕🍕</message>
                </botMessages>
                <type>Message</type>
            </botSteps>
            <botSteps>
                <botStepConditions>
                    <leftOperandName>Verified_User</leftOperandName>
                    <leftOperandType>ConversationVariable</leftOperandType>
                    <operatorType>Equals</operatorType>
                    <rightOperandValue>false</rightOperandValue>
                </botStepConditions>
                <botSteps>
                    <botNavigation>
                        <botNavigationLinks>
                            <targetBotDialog>Customer_Verification</targetBotDialog>
                        </botNavigationLinks>
                        <type>Call</type>
                    </botNavigation>
                    <type>Navigation</type>
                </botSteps>
                <type>Group</type>
            </botSteps>
            <botSteps>
                <botStepConditions>
                    <leftOperandName>Location</leftOperandName>
                    <leftOperandType>ConversationVariable</leftOperandType>
                    <operatorType>IsNotSet</operatorType>
                </botStepConditions>
                <botSteps>
                    <botNavigation>
                        <botNavigationLinks>
                            <targetBotDialog>Select_Location</targetBotDialog>
                        </botNavigationLinks>
                        <type>Call</type>
                    </botNavigation>
                    <type>Navigation</type>
                </botSteps>
                <type>Group</type>
            </botSteps>
            <botSteps>
                <botVariableOperation>
                    <botInvocation>
                        <invocationActionName>CreateOrderService</invocationActionName>
                        <invocationActionType>apex</invocationActionType>
                        <invocationMappings>
                            <parameterName>customer</parameterName>
                            <type>Input</type>
                            <variableName>Contact</variableName>
                            <variableType>ConversationVariable</variableType>
                        </invocationMappings>
                        <invocationMappings>
                            <parameterName>location</parameterName>
                            <type>Input</type>
                            <variableName>Location</variableName>
                            <variableType>ConversationVariable</variableType>
                        </invocationMappings>
                        <invocationMappings>
                            <parameterName>output</parameterName>
                            <type>Output</type>
                            <variableName>Pizza_Order</variableName>
                            <variableType>ConversationVariable</variableType>
                        </invocationMappings>
                    </botInvocation>
                    <type>Set</type>
                </botVariableOperation>
                <type>VariableOperation</type>
            </botSteps>
            <botSteps>
                <botMessages>
                    <message>Perfect, let&apos;s work on your order from our {!Location.Name} location</message>
                </botMessages>
                <type>Message</type>
            </botSteps>
            <botSteps>
                <botNavigation>
                    <botNavigationLinks>
                        <targetBotDialog>Add_Items_to_Order</targetBotDialog>
                    </botNavigationLinks>
                    <type>Redirect</type>
                </botNavigation>
                <type>Navigation</type>
            </botSteps>
            <developerName>New_Order</developerName>
            <label>New Order</label>
            <mlIntent>New_Order</mlIntent>
            <showInFooterMenu>false</showInFooterMenu>
        </botDialogs>
        <conversationVariables>
            <dataType>Object</dataType>
            <developerName>Contact</developerName>
            <label>Contact</label>
        </conversationVariables>
        <conversationVariables>
            <dataType>Text</dataType>
            <developerName>Delivery_Address</developerName>
            <label>Delivery Address</label>
        </conversationVariables>
        <conversationVariables>
            <dataType>Object</dataType>
            <developerName>Pizza_Order</developerName>
            <label>Pizza Order</label>
        </conversationVariables>
        <entryDialog>Welcome</entryDialog>
        <mainMenuDialog>Main_Menu</mainMenuDialog>
    </botVersions>
    <contextVariables>
        <contextVariableMappings>
            <SObjectType>LiveChatTranscript</SObjectType>
            <fieldName>LiveChatTranscript.ChatKey</fieldName>
            <messageType>WebChat</messageType>
        </contextVariableMappings>
        <dataType>Text</dataType>
        <developerName>ChatKey</developerName>
        <label>Chat Key</label>
    </contextVariables>
    <contextVariables>
        <contextVariableMappings>
            <SObjectType>LiveChatTranscript</SObjectType>
            <fieldName>LiveChatTranscript.ContactId</fieldName>
            <messageType>WebChat</messageType>
        </contextVariableMappings>
        <dataType>Id</dataType>
        <developerName>ContactId</developerName>
        <label>Contact Id</label>
    </contextVariables>
    <contextVariables>
        <contextVariableMappings>
            <SObjectType>LiveChatTranscript</SObjectType>
            <fieldName>LiveChatTranscript.LiveChatVisitorId</fieldName>
            <messageType>WebChat</messageType>
        </contextVariableMappings>
        <dataType>Id</dataType>
        <developerName>EndUserId</developerName>
        <label>End User Id</label>
    </contextVariables>
    <contextVariables>
        <contextVariableMappings>
            <SObjectType>LiveChatTranscript</SObjectType>
            <fieldName>LiveChatTranscript.Id</fieldName>
            <messageType>WebChat</messageType>
        </contextVariableMappings>
        <dataType>Id</dataType>
        <developerName>RoutableId</developerName>
        <label>Routable Id</label>
    </contextVariables>
....<conversationChannelProviders>
        <agentRequired>false</agentRequired>
        <chatButtonName>Chat_Button_For_Bot</chatButtonName>
    </conversationChannelProviders>
    <label>Astro&apos;s Pizza</label>
</Bot>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Pizza_Bot</members>
        <name>Bot</name>
    </types>
    <version>45.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

