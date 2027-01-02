---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7bc521c8ca446ed0eaf36ab3e7f48b87d2b9b29e274e6caa84f5c4402ce33039
title: BotVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-botversion.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-botversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 121ad7744585a166d8179378867a3ed0d953690f175f6903013827d2a10132ae
products:
  - Salesforce Platform
---

# BotVersion

Represents the configuration details for a specific Einstein Bot version, including dialogs and variables.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

BotVersion components have the suffix `.bot` and are stored in the `bot` folder. BotVersion is a top-level child of Bot and shares its suffix and file directory.

## Version

Introduced in API version 43.0.

## Special Access Rules

BotVersion is available only if Chat and Einstein Bots are enabled in your org.

Bot metadata deployment and retrieval are not supported for Lead Nurturing and Sales Coach Agents.

## Fields

### articleAnswersGPTEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether GPT-based article answers are enabled for this bot version. When enabled, the bot generates responses from knowledge articles.

### botDialogGroups

- **Type:** [BotDialogGroup[]](#botdialoggroup-type)
- **Required:** No
- **Description:** The list of dialog groups in this bot version.

### botDialogs

- **Type:** [BotDialog[]](#botdialog-type)
- **Required:** No
- **Description:** The list of dialogs in this bot version.

### citationsEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether citations are enabled for this bot version. When enabled, the bot includes source references with generated answers.

### company

- **Type:** string
- **Required:** No
- **Description:** Reserved for internal use.

### conversationDefinitionPlanners

- **Type:** [ConversationDefinitionPlanner[]](#conversationdefinitionplanner-type)
- **Required:** No
- **Description:** Represents the API name of the Agent planner service [GenAiPlanner](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-genaiplanner.md).

### conversationGoals

- **Type:** [ConversationDefinitionGoal[]](#conversationdefinitiongoal-type)
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** The list of goals in this bot version.

### conversationSystemDialogs

- **Type:** [ConversationSystemDialog[]](#conversationsystemdialog-type)
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** A system function assigned to a dialog.

### conversationVariables

- **Type:** [ConversationVariable[]](#conversationvariable-type)
- **Required:** No
- **Introduced:** API version 44.0
- **Description:** A container that stores a specific piece of data collected from the customer. You can use variables within dialog actions as both inputs and outputs.

### copilotPrimaryLanguage

- **Type:** [Language (enumeration of type string)](#language-type)
- **Required:** No
- **Description:** Represents the primary language of a Copilot or Agent.

### copilotSecondaryLanguages

- **Type:** string
- **Required:** No
- **Description:** Reserved for internal use.

### defaultStdObjForContactIdFltrEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a default contact ID filter is applied to standard object queries for this bot version.

### entryDialog

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A reference to the first dialog that the bot presents to your customer. For example, `Welcome`.

### initialIntentDetectionEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for internal use.

### intentDisambiguationEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for internal use.

### intentThreshold

- **Type:** double
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Specifies how strictly a user message must match with a bot intent.

Valid values are between 1 and 5, where 1 is the least strict and 5 is the most strict.

To turn on this feature, contact Salesforce Customer Support.

### intentV3Enabled

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for internal use.

### isScriptCompatibleAgent

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this bot version is compatible with script-based agent configurations.

### knowledgeActionEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a knowledge action is enabled. The default value is `false`.

### knowledgeFallbackEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for internal use.

### mainMenuDialog

- **Type:** string
- **Required:** No
- **Description:** A reference to the dialog identified as the main menu dialog. For example, `Main Menu`.

### nlpProviders

- **Type:** [ConversationDefinitionNlpProvider[]](#conversationdefinitionnlpprovider-type)
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** Defines the language provider which is used for a particular language.

### responseDelayMilliseconds

- **Type:** int
- **Required:** No
- **Description:** An optional default or custom delay after every bot response to simulate typing.

### role

- **Type:** string
- **Required:** No
- **Description:** Reserved for internal use.

### smallTalkEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether small talk is enabled for this bot version. When enabled, the bot responds to casual conversation outside defined dialog flows.

### staticPromptsEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether static prompts are enabled for this bot version. When enabled, the bot shows predefined prompt messages to users during conversations.

### stopRecPrompts

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether recommended prompts are suppressed for this bot version. When suppressed, the bot doesn't show suggested follow-up prompts to users.

### stopWelcomePrompts

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether welcome prompts are suppressed for this bot version. When suppressed, the bot doesn't show introductory prompt options when a conversation begins.

### surfacesEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for internal use.

### toneType

- **Type:** [GenAiBotToneType (enumeration of type string)](#genaibottonetype-type)
- **Required:** No
- **Description:** The tone of the bot.
- **Possible values:**
  - **Casual**
  - **Formal**
  - **Neutral**

### welcomeRecommendations

- **Type:** [WelcomeRecommendation[]](#welcomerecommendation-type)
- **Required:** No
- **Description:** The list of WelcomeRecommendation components that define options or actions shown to users at the start of a conversation with this bot version.

### billingMode

- **Type:** [AgentBillingMode (enumeration of type string)](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-aiagentdefinitionversion.md#billingmode)
- **Required:** No
- **Description:** Specifies the billing mode for this bot version. The billing mode determines how usage is metered and charged.

## BotDialog Type

The list of dialogs in this bot version.

### Fields

#### botDialogGroup

- **Type:** string
- **Required:** No
- **Description:** The bot dialog group that contains this bot dialog.

#### botSteps

- **Type:** [BotStep[]](#botstep-type)
- **Required:** No
- **Description:** A list of steps that are executed as part of the dialog.

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of the bot dialog.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

This unique name prevents conflicts with other dialogs associated with the same bot version. This name can contain only underscores and alphanumeric characters. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

**note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

#### isPlaceholderDialog

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** In a bot block, indicates whether a dialog is a placeholder (`true`) or not (`false`). In a bot template or bot version not associated with a bot block, this field is read-only and the value is `false`.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A label that identifies the dialog throughout the Salesforce user interface.

#### mlIntent

- **Type:** string
- **Required:** No
- **Description:** Required.

A label that identifies the dialog throughout the Salesforce user interface. The name of the intent associated with a dialog.

#### mlIntentTrainingEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 46.0
- **Description:** Indicates whether Einstein is turned on to train an intent model for the dialog intent (`true`) or turned off for the exact match option (`false`). The default value is `false`.

#### showInFooterMenu

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to show this dialog in the Bot Options menu. The default value is `false`.

## BotDialogGroup Type

The list of dialog groups in this bot version.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of the bot dialog group.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

This unique name prevents conflicts with other dialog groups associated with the same bot version. This name can contain only underscores and alphanumeric characters. The name must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

**note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A label that identifies the dialog group throughout the Salesforce user interface.

## BotInvocation Type

Bot Invocation used by a BotStep of type `Invocation`.

### Fields

#### invocationActionName

- **Type:** string
- **Required:** No
- **Description:** The name of the invocable action used by a Bot Invocation.

#### invocationActionType

- **Type:** [ConversationInvocableTargetType (enumeration of type string)](#conversationinvocabletargettype-type)
- **Required:** No
- **Description:** Available dialog action types are:

Values are:
- **Possible values:**
  - **apex**
  - **externalService** — (Available in API version 53.0 and later.)
  - **flow**
  - **logFeedback** — (Available in API version 51.0 and later.)
  - **logGoalAchieved** — (Deprecated in API version 57.0 and later.)
  - **standardInvocableAction**

#### invocationMappings

- **Type:** [BotInvocationMapping[]](#botinvocationmapping-type)
- **Required:** No
- **Description:** List of Bot Invocation Mappings for a Bot Invocation.

## BotInvocationMapping Type

List of Bot Invocation Mappings for a Bot Invocation.

### Fields

#### parameterName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Name of an Input/Output parameter of the parent Bot Invocation target.

#### recordName

- **Type:** string
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Name of the record that is used as part of an Invocation mapping.

#### type

- **Type:** [BotInvocationMappingType (enumeration of type string)](#botinvocationmappingtype-type)
- **Required:** Yes
- **Description:** Required.

Values are:
- **Possible values:**
  - **Input**
  - **Output**

#### value

- **Type:** string
- **Required:** No
- **Description:** Literal value to be assigned to the specified parameter.

#### variableName

- **Type:** string
- **Required:** No
- **Description:** Name of the Bot Variable that is used as part of an Invocation mapping.

#### variableType

- **Type:** [ConversationVariableType (enumeration of type string)](#conversationvariabletype-type)
- **Required:** No
- **Description:** This field relates to the type of variable used in this invocation mapping.

Values are:
- **Possible values:**
  - **ContextVariable**
  - **ConversationVariable**
  - **PageContextVariable**

## BotInvocationMappingType Type

Represents the type of parameter mapping used when invoking a bot.

## BotMessage Type

A bot message used by a BotStep of type `Message`.

### Fields

#### message

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Message to display as part of an outgoing message from the bot to the customer.

#### messageIdentifier

- **Type:** string
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** A unique key that identifies a message within a dialog. It is used to link translated labels to labels within the message. This field is recommended for all message records and is required for translated message labels. If a message is created via the UI, the `messageIdentifier` is automatically generated. If a message is created via API, the `messageIdentifier` must be provided. `messageIdentifier` can contain letters, numbers, dashes, and underscores, up to 255 characters.

## BotNavigation Type

Bot navigation used by a BotStep of type `Navigation`.

### Fields

#### botNavigationLinks

- **Type:** [BotNavigationLink[]](#botnavigationlink-type)
- **Required:** No
- **Description:** List of Bot Navigation links associated with a Bot Navigation of type `Call` or `Redirect`.

#### type

- **Type:** [BotNavigationType (enumeration of type string)](#botnavigationtype-type)
- **Required:** Yes
- **Description:** Required.

Values are:
- **Possible values:**
  - **Call**
  - **Redirect**
  - **TransferToAgent**

## BotNavigationLink Type

List of Bot Navigation links associated with a Bot Navigation of type `Call` or `Redirect`.

### Fields

#### label

- **Type:** string
- **Required:** No
- **Description:** Label displayed when more than one Bot Navigation Link is available under a Bot Navigation of type `Redirect`. The target dialog label is used when no label is provided.

#### targetBotDialog

- **Type:** string
- **Required:** No
- **Description:** Name of the target dialog to be called as part of this Bot Navigation Link.

#### targetVariable

- **Type:** string
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** In the Redirect to Dialog Rule Action, the ID of the target object variable to be called as part of this Bot Navigation link.

#### targetVariableType

- **Type:** [ConversationVariableType (enumeration of type string)](#conversationvariabletype-type)
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** In the Redirect to Dialog Rule Action, the type of variable referred to in `targetVariable`. Values are:
- **Possible values:**
  - **ContextVariable**
  - **ConversationVariable**
  - **PageContextVariable**

## BotNavigationType Type

Represents the type of navigation a bot uses to move between steps or dialogs in a conversation.

## BotQuickReplyOption Type

List of static choice options used by a bot variable operation of type `Collect` and `quickReplyType` of `Static`.

### Fields

#### literalValue

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Value to be displayed as a menu or button choice to your customer.

#### quickReplyOptionIdentifier

- **Type:** string
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** A unique key that identifies a quick reply option within a dialog. It is used to link translated labels to labels within the quick reply option. This field is recommended for all quick reply option records and is required for translated quick reply option labels. If a quick reply option is created via the UI, the `quickReplyOptionIdentifier` is automatically generated. If a message is created via API, the` quickReplyOptionIdentifier` must be provided. `quickReplyOptionIdentifier` can contain letters, numbers, dashes, and underscores, up to 255 characters.

## BotQuickReplyType Type

Represents the type of a quick reply option in a bot conversation.

## BotStep Type

A step that is executed as part of the dialog.

### Fields

#### booleanFilter

- **Type:** string
- **Required:** No
- **Description:** This field is reserved for future use.

#### botInvocation

- **Type:** [BotInvocation](#botinvocation-type)
- **Required:** No
- **Description:** Bot Invocation used by a BotStep of type `Invocation`.

#### botMessages

- **Type:** [BotMessage[]](#botmessage-type)
- **Required:** No
- **Description:** List of bot messages used by a BotStep of type `Message`.

#### botNavigation

- **Type:** [BotNavigation](#botnavigation-type)
- **Required:** No
- **Description:** Bot Navigation used by a BotStep of type `Navigation`.

#### botStepConditions

- **Type:** [BotStepCondition[]](#botstepcondition-type)
- **Required:** No
- **Description:** List of BotStep conditions associated with a BotStep of type `Group`.

#### botSteps

- **Type:** [BotStep[]](#botstep-type)
- **Required:** No
- **Description:** List of BotSteps associated to a Bot Step of type `Group`.

#### botVariableOperation

- **Type:** [BotVariableOperation](#botvariableoperation-type)
- **Required:** No
- **Description:** Bot Variable Operation used by a BotStep of type `VariableOperation`.

#### conditionLogicType

- **Type:** [ConversationDefinitionLogicalOperatorType (enumeration of type string)](#conversationdefinitionlogicaloperatortype-type)
- **Required:** No
- **Description:** Represents the type of conditional logic used by a BotStep. Values are: Available in API version 58.0 and later.
- **Possible values:**
  - **And**
  - **Or**

#### conversationRecordLookup

- **Type:** [ConversationRecordLookup](#conversationrecordlookup-type)
- **Required:** No
- **Introduced:** API version 46.0
- **Description:** A lookup action to the Conversation record.

#### conversationStepGoalMappings

- **Type:** [ConversationDefinitionStepGoalMapping[]](#conversationdefinitionstepgoalmapping-type)
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** The API name of a goal used by a BotStep of type GoalStep.

#### conversationSystemMessage

- **Type:** [ConversationSystemMessage](#conversationsystemmessage-type)
- **Required:** No
- **Introduced:** API version 46.0
- **Description:** System messages that represent an action for a BotStep, such as transferring to an agent or ending a chat.

#### messageDefinition

- **Type:** [ConversationDefinitionRichMessage](#conversationdefinitionrichmessage-type)
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** List of configuration details used by a BotStep that references a messaging component.

#### stepIdentifier

- **Type:** string
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** A unique key that identifies a step within a dialog. It is used to link translated labels to labels within the step. This field is recommended for all step records and is required for translated step labels. If a step is created via the UI, the `stepIdentifier` is automatically generated. If a step is created via API, the `stepIdentifier` must be provided. The `stepIdentifier` can contain letters, numbers, dashes, and underscores, up to 255 characters.

#### type

- **Type:** [BotStepType (enumeration of type string)](#botsteptype-type)
- **Required:** Yes
- **Description:** Required.

Values are:
- **Possible values:**
  - **GoalStep** — (Available in API version 57.0 and later.)
  - **Group**
  - **Invocation**
  - **Message**
  - **Navigation**
  - **RecordLookup** — (Available in API version 48.0 and later.)
  - **RichMessage** — (Available in API version 54.0 and later.)
  - **SystemMessage**
  - **VariableOperation**
  - **Wait**

## BotStepCondition Type

List of BotStep conditions associated with a BotStep of type `Group`.

### Fields

#### leftOperandName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Name of the variable used as the left side of the condition operation.

#### leftOperandType

- **Type:** [ConversationVariableType (enumeration of type string)](#conversationvariabletype-type)
- **Required:** Yes
- **Description:** Required.

Type of the variable used as the left side of the condition operation.

Values are:
- **Possible values:**
  - **ContextVariable**
  - **ConversationVariable**
  - **PageContextVariable**

#### operatorType

- **Type:** [BotStepConditionOperatorType (enumeration of type string)](#botstepconditionoperatortype-type)
- **Required:** Yes
- **Description:** Required.

Values are:
- **Possible values:**
  - **Equals**
  - **GreaterThan** — (Available in API version 47.0 and later.)
  - **GreaterThanOrEqualTo** — (Available in API version 47.0 and later.)
  - **IsNotSet**
  - **IsSet**
  - **LessThan** — (Available in API version 47.0 and later.)
  - **LessThanOrEqualTo** — (Available in API version 47.0 and later.)
  - **NotEquals**

#### rightOperandValue

- **Type:** string
- **Required:** No
- **Description:** Value that is used as the right side of the condition operation. This value is ignored when using `IsSet` and `IsNotSet` operators.

## BotStepConditionOperatorType Type

Represents the operator types used to evaluate conditions in a bot step.

## BotStepType Type

Represents the type of a bot step, which categorizes the actions or interactions a bot performs in a conversation.

## BotVariableOperand Type

List of bot variable operands associated with a bot variable of type `Set` or `Unset`.

### Fields

#### disableAutoFill

- **Type:** boolean
- **Required:** No
- **Description:** Disables auto-fill behavior for a bot variable under a bot variable operation of type `Collect`.

#### sourceName

- **Type:** string
- **Required:** No
- **Description:** Name of the source CustomField or MlSlotClass used in the variable operation.

#### sourceType

- **Type:** [ConversationVariableOperandSourceType (enumeration of type string)](#conversationvariableoperandsourcetype-type)
- **Required:** No
- **Description:** Values are:
- **Possible values:**
  - **BotDefinition** — (Available in API version 46.0 and later.)
  - **ContextVariable** — (Available in API version 45.0 and later.)
  - **ConversationVariable**
  - **FlowDefinition** — (Available in API version 52.0 and later.)
  - **MlSlotClass**
  - **Queue** — (Available in API version 46.0 and later.)
  - **StandardConversationVariable**
  - **StandardMlSlotClass**
  - **Value**

#### sourceValue

- **Type:** string
- **Required:** No
- **Description:** Literal value used as the source for this variable operation.

#### targetName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Name of the target variable used in the variable operation.

#### targetType

- **Type:** [ConversationVariableType (enumeration of type string)](#conversationvariabletype-type)
- **Required:** Yes
- **Description:** Required.

Type of the target used in the variable operation.

Values are:
- **Possible values:**
  - **ContextVariable**
  - **ConversationVariable**
  - **PageContextVariable**

## BotVariableOperation Type

Bot variable operation used by a BotStep of type `VariableOperation`.

### Fields

#### askCollectIfSet

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** If `true`, the bot runs a Bot Variable Operation of type `Collect` regardless of whether the variable already has a value. When a value exists for a variable, the bot asks the user for the relevant information, and the bot overwrites the existing value with the user-provided value. If `false`, the bot skips variables with an existing value and maintains the existing value. The default is `false`.

#### autoSelectIfSingleChoice

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** If `true`, the bot automatically selects the answer in the conversation flow when only one button choice is available in a Bot Variable Operation of type `Collect` and a `quickReplyType` value of `Dynamic`. If `false`, the bot presents the single button choice and waits for the user’s response. The default is `false`.

#### botInvocation

- **Type:** [BotInvocation](#botinvocation-type)
- **Required:** No
- **Description:** Bot Invocation used to provide Dynamic choices by a Bot Variable Operation of type `Collect` and `quickReplyType` of `Dynamic`.

#### botMessages

- **Type:** [BotMessage[]](#botmessage-type)
- **Required:** No
- **Description:** List of Bot Messages used as prompt messages by a Bot Variable Operation of type `Collect`.

#### botQuickReplyOptions

- **Type:** [BotQuickReplyOption[]](#botquickreplyoption-type)
- **Required:** No
- **Description:** List of static choice options used by a Bot Variable Operation of type `Collect` and `quickReplyType` of `Static`.

#### botVariableOperands

- **Type:** [BotVariableOperand[]](#botvariableoperand-type)
- **Required:** No
- **Description:** List of Bot Variable Operands associated with a Bot Variable of type `Set` or `Unset`.

#### ignoreIntentRecognition

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** If `true` the bot requires a response to a Question dialog step. The bot doesn't perform intent recognition for any user messages that do not fit the entity requirements. The bot repeats the question until the customer's response fits the entity requirements.

#### invalidInputBotNavigation

- **Type:** [BotNavigation](#botnavigation-type)
- **Required:** No
- **Description:** Bot Navigation used by a Bot Variable Operation of type `Collect`. This navigation is executed when the associated Bot Invocation doesn’t return any options.

#### messageDefinition

- **Type:** [ConversationDefinitionRichMessage](#conversationdefinitionrichmessage-type)
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** Configuration details that reference a messaging component. Outputs are used by a Bot Variable Operation of type `Set`.

#### optionalCollect

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** If `true`, the bot asks the repair attempts once and then moves on to the next dialog step. The default value is `false`.

#### quickReplyOptionTemplate

- **Type:** string
- **Required:** No
- **Description:** Formula template used to resolve a label for Dynamic choice options of type `Object`.

#### quickReplyType

- **Type:** [BotQuickReplyType (enumeration of type string)](#botquickreplytype-type)
- **Required:** No
- **Description:** Values are:
- **Possible values:**
  - **Dynamic**
  - **Static**

#### quickReplyWidgetType

- **Type:** [BotWidgetType (enumeration of type string)](#botwidgettype-type)
- **Required:** No
- **Description:** Values are:
- **Possible values:**
  - **Buttons**
  - **Menu**

#### retryMessages

- **Type:** [BotMessage[]](#botmessage-type)
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** In [Conversation Repair](https://help.salesforce.com/articleView?id=bots_service_setup_dialog_question_text.htm), the messages assigned to repair attempts.

#### sourceVariableName

- **Type:** string
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Name of the source `VariableName` used in the variable operation.

#### sourceVariableType

- **Type:** [ConversationVariableType (enumeration of type string)](#conversationvariabletype-type)
- **Required:** No
- **Description:** This name defines the data type of `VariableName` used in the variable operation.

Values are:
- **Possible values:**
  - **ContextVariable**
  - **ConversationVariable**
  - **PageContextVariable**

#### successMessages

- **Type:** [BotMessage[]](#botmessage-type)
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** In a File dialog step, the message displayed to the customer as part of type `CollectAttachment` to confirm a successful file upload.

#### type

- **Type:** [BotVariableOperationType (enumeration of type string)](#botvariableoperationtype-type)
- **Required:** Yes
- **Description:** Required.

Values are:
- **Possible values:**
  - **Collect**
  - **CollectAttachment** — (Available in API version 57.0 and later.)
  - **Set**
  - **SetConversationLanguage** — (Available in API version 53.0 and later.)
  - **Unset**

#### variableOperationIdentifier

- **Type:** string
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** A unique key that identifies a variable operation within a dialog. It is used to link translated labels to labels within the variable operation. This field is recommended for all variable operation records and is required for translated variable operation labels. If a variable operation is created via the UI, the `variableOperationIdentifier` is automatically generated. If a variable operation is created via API, the `variableOperationIdentifier` must be provided. `variableOperationIdentifier` can contain letters, numbers, dashes, and underscores, up to 255 characters.

## BotVariableOperationType Type

Represents the type of operation performed on variables in a bot.

## BotWidgetType Type

Represents the type of widget, such as a menu or buttons, used in a bot.

## ConversationDataType Type

Represents the data type of a conversation variable.

## ConversationDefinitionGoal Type

A goal included in the bot version.

### Version

Introduced in API version 57.0.

### Fields

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A unique name that prevents conflicts with other goals associated with the same bot version. This name can contain only underscores and alphanumeric characters. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A label that identifies the goal throughout the Salesforce user interface. This label can contain only underscores and alphanumeric characters. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

## ConversationDefinitionLogicalOperatorType Type

Represents the logical operator that combines conditions in a conversation definition.

## ConversationDefinitionNlpProvider Type

Defines the natural language service that is used for the language assigned to a bot version.

### Version

Introduced in API version 49.0.

### Fields

#### language

- **Type:** [Language (enumeration of type string)](#language-type)
- **Required:** No
- **Description:** Required.

The language assigned to a bot version.

#### nlpProviderName

- **Type:** string
- **Required:** No
- **Description:** If nlpProviderType is EinsteinAI, this field is blank. If Apex, this field holds the Apex class name of the service.

#### nlpProviderType

- **Type:** [ConversationDefinitionNlpProviderType (enumeration of type string)](#conversationdefinitionnlpprovidertype-type)
- **Required:** Yes
- **Description:** Required.

Default value is `EinsteinAi`.
- **Possible values:**
  - **EinsteinAi**
  - **Apex**

## ConversationDefinitionNlpProviderType Type

Represents the type of natural-language processing (NLP) provider for a conversation definition.

## ConversationDefinitionPlanner Type

Represents the API name for the Agent planner service.

### Version

Introduced in API version 60.0.

### Fields

#### genAiPlannerName

- **Type:** string
- **Required:** Yes
- **Description:** The name of an agent planner service that uses a large language model (LLM) and a reasoning strategy to decompose a given task into smaller subtasks, identify the most suitable actions for each subtask, and invoke them.

## ConversationDefinitionRichMessage Type

Represents the configuration details for referencing a messaging component, such as an enhanced link.

### Version

Introduced in API version 54.0.

### Fields

#### executionType

- **Type:** [ConversationMessageExecutionType (enumeration of type string)](#conversationmessageexecutiontype-type)
- **Required:** No
- **Description:** Specifies whether the rich message is processed synchronously or asynchronously.

#### messageDefinitionMappings

- **Type:** [BotInvocationMapping[]](#botinvocationmapping-type)
- **Required:** No
- **Description:** List of mappings for referencing a messaging component. Includes any input parameters and their values. Optionally, specifies the conversation variable for storing any outputs.

Input parameter values can be either static values or references to conversation or context variables.

#### messageDefinitionName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The API name of the messaging component referenced by the bot.

## ConversationDefinitionStepGoalMapping Type

Represents the association between a goal and a BotStep. A goal can be associated with only one BotStep and one dialog at a time.

### Version

Introduced in API version 57.0.

### Fields

#### goalName

- **Type:** string
- **Required:** Yes
- **Description:** The API name of the goal.

## ConversationInvocableTargetType Type

Represents the type of target for an invocable action in a conversation.

## ConversationMappingType Type

Represents the type of mapping for conversation data.

## ConversationMessageExecutionType Type

Represents whether a conversation message runs synchronously or asynchronously.

## ConversationRecordLookup Type

Information related to the linked conversation. Currently only works on Lightning Knowledge.

### Version

Introduced in API version 46.0.

### Fields

#### conditions

- **Type:** [ConversationRecordLookupCondition[]](#conversationrecordlookupcondition-type)
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** The conditions associated with this lookup.

#### filterLogic

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** The logical operator that connects the conditions.

Values are:

Available in API version 51.0 and later.
- **Possible values:**
  - **And**
  - **Or**

#### lookupFields

- **Type:** [ConversationRecordLookupField[]](#conversationrecordlookupfield-type)
- **Required:** No
- **Description:** Definition of the fields that are used for this lookup.

#### maxLookupResults

- **Type:** int
- **Required:** Yes
- **Description:** Required.

The maximum number of records to return (1-3).

#### SObjectType

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Specifies the SObjectType of the ID stored in a bot variable.

#### sortFieldName

- **Type:** string
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** The name of the field used to sort the lookup results.

#### sortOrder

- **Type:** [SortOrder (enumeration of type string)](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-report.md#sortorder-type)
- **Required:** No
- **Description:** The display order of the lookup results.

Values are:

Available in API version 51.0 and later.
- **Possible values:**
  - **Asc**
  - **Desc**

#### sourceVariableName

- **Type:** string
- **Required:** No
- **Description:** The input for this lookup operation.

#### sourceVariableType

- **Type:** [ConversationVariableType (enumeration of type string)](#conversationvariabletype-type)
- **Required:** No
- **Description:** Type of the target used in the variable operation.

Values are:
- **Possible values:**
  - **ContextVariable**
  - **ConversationVariable**
  - **PageContextVariable**

#### targetVariableName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The variable that holds the results of this lookup.

## ConversationRecordLookupCondition Type

List of conditions associated with a ConversationRecordLookup.

### Version

Introduced in API version 51.0.

### Fields

#### leftOperand

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Field on which the condition operation takes place.

#### operatorType

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The operator applied to the leftOperand.

Values are:
- **Possible values:**
  - **Equals**
  - **NotEquals**
  - **IsSet**
  - **IsNotSet**
  - **GreaterThan**
  - **LessThan**
  - **GreaterThanOrEqualTo**
  - **LessThanOrEqualTo**

#### rightOperandName

- **Type:** string
- **Required:** No
- **Description:** The name of the variable to compare against.

#### rightOperandType

- **Type:** [ConversationVariableType (enumeration of type string)](#conversationvariabletype-type)
- **Required:** No
- **Description:** The type of the variable to compare against.

Values are:
- **Possible values:**
  - **ContextVariable**
  - **ConversationVariable**
  - **PageContextVariable**

#### rightOperandValue

- **Type:** string
- **Required:** No
- **Description:** The custom value to compare against. This value is ignored when using `IsSet` and `IsNotSet` operators.

#### sortOrder

- **Type:** int
- **Required:** Yes
- **Description:** Required.

Order in which the conditions are applied.

## ConversationRecordLookupField Type

The fields used in a conversation record lookup.

### Version

Introduced in API version 46.0.

### Fields

#### fieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Defines the field names used in the Conversation Lookup function.

## ConversationSystemDialog Type

A system function assigned to a dialog.

### Version

Introduced in API version 48.0.

### Fields

#### dialog

- **Type:** string
- **Required:** Yes
- **Description:** The dialog name triggered when this system event fires.

#### type

- **Type:** [ConversationSystemDialogType (enumeration of type string)](#conversationsystemdialogtype-type)
- **Required:** Yes
- **Description:** The type of system event. Required.
- **Possible values:**
  - **Disambiguation** — (Reserved for Future Use)
  - **DisambiguationFailed** — (Reserved for Future Use)
  - **ErrorHandling**
  - **KnowledgeAction** — (Available in API version 60.0.)
  - **KnowledgeFallback** — (Available in API version 51.0.)
  - **TransferFailed**

## ConversationSystemDialogType Type

Represents the type of a system dialog in a conversation.

## ConversationSystemMessage Type

System messages that represent an action for a Bot Step, such as transferring to an agent or ending a chat.

### Version

Introduced in API version 46.0.

### Fields

#### systemMessageMappings

- **Type:** [ConversationSystemMessageMapping[]](#conversationsystemmessagemapping-type)
- **Required:** No
- **Description:** Defines the type of system message to be sent.

#### type

- **Type:** [ConversationSystemMessageType (enumeration of type string)](#conversationsystemmessagetype-type)
- **Required:** Yes
- **Description:** Required.

This field defines the values available for a system message.

Values are:
- **Possible values:**
  - **EndChat**
  - **Transfer**

## ConversationSystemMessageMapping Type

List of mappings that indicate additional information provided for the system message.

### Version

Introduced in API version 46.0.

### Fields

#### mappingType

- **Type:** [ConversationMappingType (enumeration of type string)](#conversationmappingtype-type)
- **Required:** Yes
- **Description:** Required.

Defines the type of mapping used in the record.

Values are:
- **Possible values:**
  - **Input**
  - **Output**

#### parameterType

- **Type:** [ConversationSystemMessageParamType (enumeration of type string)](#conversationsystemmessageparamtype-type)
- **Required:** Yes
- **Description:** Required.

Defines the type of parameter the value is mapped to.

Values are:
- **Possible values:**
  - **Transfer**

#### variableName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Name of the variable that contains the value passed to the system message.

## ConversationSystemMessageParamType Type

Represents the parameter type used in system messages in a conversation.

## ConversationSystemMessageType Type

Represents the type of a system message in a conversation.

## ConversationVariable Type

A container that stores a specific piece of data collected from the customer. You can use variables within dialog actions as both inputs and outputs.

### Version

Introduced in API version 44.0.

### Fields

#### collectionType

- **Type:** [ConversationVariableCollectionType (enumeration of type string)](#conversationvariablecollectiontype-type)
- **Required:** No
- **Description:** This field defines whether a variable is designated as a List Variable. Valid value is List.

#### dataType

- **Type:** [ConversationDataType (enumeration of type string)](#conversationdatatype-type)
- **Required:** Yes
- **Description:** Required.
- **Possible values:**
  - **Boolean**
  - **Currency**
  - **Date**
  - **DateTime**
  - **Id** — (available in API 45.0 and later.)
  - **Object**
  - **Number**
  - **Text**

#### description

- **Type:** string
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** A description of this variable. This value may be used by the Agentforce planner service.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

This name can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

#### includeInPrompt

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Indicates whether the variable is injected into the prompt sent to the Agentforce model. If `true`, the variable appears in the **Included Fields** section of the UI.

**note:** The default variables `Id` , `EndUserId` , and `EndUserLanguage` always appear in the Included Fields section of the UI, regardless of their value of `includeInPrompt` . We recommend that you don't change the value of `includeInPrompt` for these default variables, as changing the value can prevent your agent from accessing important session data.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Label that identifies a variable throughout the Salesforce user interface.

#### SObjectType

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Specifies the SObjectType of the ID stored in a bot variable.
- **Possible values:**
  - **BotDefinition**
  - **Queue**

#### visibility

- **Type:** [ConversationVariableVisibilityType (enumeration of type string)](#conversationvariablevisibilitytype-type)
- **Required:** No
- **Description:** Required. Determines which components can set this variable. If the visibility is `internal`, the variable can only be set by action outputs. If the visibility is `external`, the variable can also be set by the API.
- **Possible values:**
  - **internal**
  - **external**

## ConversationVariableCollectionType Type

Represents the collection type of a conversation variable.

## ConversationVariableOperandSourceType Type

Represents the source type of an operand variable in a conversation flow or rule condition.

## ConversationVariableType Type

Represents the type of a variable used in a conversation.

## ConversationVariableVisibilityType Type

Represents the visibility of a conversation variable, which controls where its value is exposed during a conversation.

## GenAiBotToneType Type

Represents the tone type used to configure a bot's conversational style.

## Language Type

Represents a language that Salesforce supports, used to identify and manage language settings across records and configurations.

## WelcomeRecommendation Type

Represents a welcome recommendation that contains a static utterance, such as a predefined greeting or introductory message.

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### staticUtterance

- **Type:** string
- **Required:** No
- **Description:** The fixed text shown as the welcome message or greeting in the WelcomeRecommendation component.

## Declarative Metadata Sample Definition

The following is an example of a BotVersion.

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
                    <messageIdentifier>Greeting_Message</messageIdentifier>
                </botMessages>
                <stepIdentifier>Greeting</stepIdentifier>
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
                    <stepIdentifier>Call_Customer_Verification</stepIdentifier>
                    <type>Navigation</type>
                </botSteps>
                <stepIdentifier>Verify_User</stepIdentifier>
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
                    <stepIdentifier>Call_Select_Location</stepIdentifier>
                    <type>Navigation</type>
                </botSteps>
                <stepIdentifier>Set_Location</stepIdentifier>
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
                    <variableOperationIdentifier>Set_Order</variableOperationIdentifier>
                </botVariableOperation>
                <stepIdentifier>Create_Order</stepIdentifier>
                <type>VariableOperation</type>
            </botSteps>
            <botSteps>
                <botMessages>
                    <message>Perfect, let&apos;s work on your order from our {!Location.Name} location</message>
                    <messageIdentifier>Start_Order_Message</messageIdentifier>
                </botMessages>
                <stepIdentifier>Start_Order</stepIdentifier>
                <type>Message</type>
            </botSteps>
            <botSteps>
                <messageDefinition>
                    <messageDefinitionName>Astros_Pizza_Menu</messageDefinitionName>
                </messageDefinition>
                <stepIdentifier>36e5a7cb-50c4-4279-aa06-1217eba1bf62</stepIdentifier>
                <type>RichMessage</type>
            </botSteps>
            <botSteps>
                <botNavigation>
                    <botNavigationLinks>
                        <targetBotDialog>Add_Items_to_Order</targetBotDialog>
                    </botNavigationLinks>
                    <type>Redirect</type>
                </botNavigation>
                <stepIdentifier>Proceed_To_Add_Items</stepIdentifier>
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
    <label>Astro&apos;s Pizza</label>
</Bot>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Astros Pizza_Bot.v1</members>
        <name>BotVersion</name>
    </types>
    <version>45.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

