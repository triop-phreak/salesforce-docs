---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c477131fb830bcfc2feb8160074286574017d3bfd15344a957c5e306797237a
title: AiAgentDefinitionVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-aiagentdefinitionversion.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-aiagentdefinitionversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a96c7744c345b4c6c99b5a42a9c7fa737ca0ab82e5fbbdc455a11d8698045640
products:
  - Salesforce Platform
---

# AiAgentDefinitionVersion

Represents a version of an Agentforce agent definition, conversation variables, planner configuration, and behavior settings. For information about retrieving and deploying an Agentforce agent, see Use [Use Metadata to Move an Agent to a New Org](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-deploy-metadata.html).

The `fullName` is the agent's API name, for example, `MyAgent`. Each version of the agent is an AiAgentDefinitionVersion component named with a version number, for example `MyAgent#1` or `MyAgent#2`.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AiAgentDefinitionVersion components have the suffix `.aiAgentDefinitionVersion-meta.xml suffix` and are stored in a subfolder for the agent in the `AiAgentDefinitionVersions` folder. Agent components are stored in these subfolders:

- `plannerActions/`
- `localActions/`
- `agentGraph/`
- `agentScript/`—contains a compiled copy of the script, not the Agent Script source

## Version

Introduced in API version 68.0.

## Special Access Rules

AiAgentDefinitionVersion is available only if Agents is enabled in your org.

## Fields

### aiAgentFieldLevelRecordAccesses

- **Type:** [AiAgentDefinitionFieldLevelRecordAccess[]](#aiagentdefinitionfieldlevelrecordaccess-type)
- **Required:** No
- **Description:** The field-level record access settings that define which object fields the agent can read or write.

### articleAnswersGPTEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the agent generates answers from knowledge articles using generative AI (`true`) or not (`false`).

### billingMode

- **Type:** AgentBillingMode (enumeration of type string)
- **Required:** No
- **Description:** The billing model for the agent.
- **Possible values:**
  - **ActionBased**
  - **OutcomeBased**

### botDialogs

- **Type:** [BotDialog[]](#botdialog-type)
- **Required:** No
- **Description:** The list of dialogs in this agent version.

**note:** This field isn't returned when you retrieve the metadata. To set the welcome, error, and escalation messages, use `welcomeMessage` , `errorMessage` , and `escalationMessage` . You can't specify this field together with any of those message fields in the same agent version.

### citationsEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the agent includes citations in its responses (`true`) or not (`false`).

### company

- **Type:** string
- **Required:** No
- **Description:** Reserved for internal use.

### conversationVariables

- **Type:** [ConversationVariable[]](#conversationvariable-type)
- **Required:** No
- **Description:** A container that stores a specific piece of data collected from the customer. You can use variables within dialog actions as both inputs and outputs.

### copilotPrimaryLanguage

- **Type:** Language (enumeration of type string)
- **Required:** No
- **Description:** The primary language that the agent uses in conversations.

### copilotSecondaryLanguages

- **Type:** string
- **Required:** No
- **Description:** The additional languages that the agent supports beyond the primary language.

### entryDialog

- **Type:** string
- **Required:** No
- **Description:** A reference to the first dialog that the agent presents to your customer.

**note:** This field isn't returned when you retrieve the metadata. To set the welcome, error, and escalation messages, use `welcomeMessage` , `errorMessage` , and `escalationMessage` .

### errorMessage

- **Type:** string
- **Required:** No
- **Description:** The message that the agent displays when it encounters an error.

### escalationMessage

- **Type:** string
- **Required:** No
- **Description:** The message that the agent displays when it escalates a conversation to a human.

### genAiPlannerName

- **Type:** string
- **Required:** No
- **Description:** The API name of the planner that powers the agent's reasoning and actions.

**note:** This field isn't returned when you retrieve the metadata. To set the welcome, error, and escalation messages, use `welcomeMessage` , `errorMessage` , and `escalationMessage` .

### isScriptCompatibleAgent

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the agent is compatible with Agent Script (`true`) or not (`false`).

### knowledgeActionEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the agent can use knowledge actions to answer questions (`true`) or not (`false`).

### knowledgeFallbackEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the agent falls back to knowledge articles when no other action applies (`true`) or not (`false`).

### mainMenuDialog

- **Type:** string
- **Required:** No
- **Description:** A reference to the dialog identified as the main menu dialog.This field isn't returned when you retrieve the metadata. To set the welcome, error, and escalation messages, use `welcomeMessage`, `errorMessage`, and `escalationMessage`.

### planner

- **Type:** [AiAgentDefinitionPlanner](#aiagentdefinitionplanner-type)
- **Required:** No
- **Description:** The planner configuration that defines how the agent selects and runs actions.

### role

- **Type:** string
- **Required:** No
- **Description:** A description of the agent's role and purpose.

### smallTalkEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the agent responds to small talk (`true`) or not (`false`).

### staticPromptsEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the agent uses static prompts (`true`) or not (`false`).

### status

- **Type:** BotStatusCode (enumeration of type string)
- **Required:** No
- **Description:** The activation status of the agent.
- **Possible values:**
  - **Active**
  - **Inactive**

### stopRecPrompts

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the agent stops showing recommended prompts (`true`) or not (`false`).

### surfacesEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the agent is available across its configured surfaces (`true`) or not (`false`).

### toneType

- **Type:** GenAiBotToneType (enumeration of type string)
- **Required:** No
- **Description:** The conversational tone that the agent uses in its responses.
- **Possible values:**
  - **Casual**
  - **Formal**
  - **Neutral**

### version

- **Type:** int
- **Required:** No
- **Description:** The version number of the agent definition.

### welcomeMessage

- **Type:** string
- **Required:** No
- **Description:** The message that the agent displays at the start of a conversation.

## AgentBillingMode Type

Represents a billing mode for an agent. The billing mode defines how usage or costs are tracked and applied.

## AiAgentDefinitionFieldLevelRecordAccess Type

Represents the field-level record access settings that define which object fields the agent can read or write.

### Fields

#### accessLevel

- **Type:** AiAgentRecordAccessLevel (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The level of access that the agent has to the specified field.
- **Possible values:**
  - **ReadWrite**

#### field

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The API name of the field that the access setting applies to.

#### object

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The API name of the object that the access setting applies to.

## AiAgentDefinitionPlanner Type

Represents the planner configuration that defines how the agent selects and runs actions.

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### attributeMappings

- **Type:** [GenAiPlannerAttrMapping[]](#genaiplannerattrmapping-type)
- **Required:** No
- **Description:** The attribute mappings that the planner uses.

#### botTemplate

- **Type:** string
- **Required:** No
- **Description:** The API name of the bot template that the planner is based on.

#### capabilities

- **Type:** string
- **Required:** No
- **Description:** The capabilities available to the planner.

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of the planner.

#### genAiFunctions

- **Type:** [GenAiPlannerFunctionDef[]](#genaiplannerfunctiondef-type)
- **Required:** No
- **Description:** The functions available to the planner.

#### genAiPlugins

- **Type:** [GenAiPlannerFunctionDef[]](#genaiplannerfunctiondef-type)
- **Required:** No
- **Description:** The plugins available to the planner.

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The label displayed in the Salesforce user interface.

#### plannerSurfaces

- **Type:** [AiPlannerSurfaceDef[]](#aiplannersurfacedef-type)
- **Required:** No
- **Description:** The surfaces on which the planner is available.

#### plannerType

- **Type:** PlannerType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The type of planner that powers the agent.
- **Possible values:**
  - **AiCopilot__AgileAppDev**
  - **AiCopilot__ReAct**
  - **AiCopilot__SequentialPlannerIntentClassifier**
  - **Atlas__ConcurrentMultiAgentOrchestration**
  - **Atlas__VoiceAgent**
  - **BYOP__waiiplanner**
  - **SentOS__SearchAgent**

#### ruleExpressionAssignments

- **Type:** [GenAiPlannerRuleExprAsgn[]](#genaiplannerruleexprasgn-type)
- **Required:** No
- **Description:** The rule expression assignments for the planner.

#### ruleExpressions

- **Type:** [GenAiPlannerRuleExprDef[]](#genaiplannerruleexprdef-type)
- **Required:** No
- **Description:** The rule expressions defined for the planner.

## AiAgentRecordAccessLevel Type

Represents the level of record access that an AI agent has in the org.

## AiPlannerSurfaceDef Type

Represents a surface definition for an AI planner. It includes the surface identifier, surface type, whether adaptive responses and call recording are allowed, and the outbound route configurations.

### Fields

#### adaptiveResponseAllowed

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether adaptive responses are allowed for this surface definition (`true`) or not (`false`). When `true`, the planner can adjust its output dynamically based on contextual signals.

#### callRecordingAllowed

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether call recording is allowed for this surface definition (`true`) or not (`false`).

#### outboundRouteConfigs

- **Type:** [AiPlannerSurfOtbdRouteDef[]](#aiplannersurfotbdroutedef-type)
- **Required:** No
- **Description:** Represents one or more AiPlannerSurfOtbdRouteDef components that define the outbound route configurations for this surface definition. You can specify multiple entries.

#### surface

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The unique name that identifies the surface that this definition applies to.

#### surfaceType

- **Type:** SurfaceType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The type of surface that this definition applies to.

## AiPlannerSurfOtbdRouteDef Type

Represents an outbound route definition for an AI planner surface. It includes the route name, route type, and escalation message.

### Fields

#### escalationMessage

- **Type:** string
- **Required:** No
- **Description:** The message used when an escalation occurs on this outbound route.

#### outboundRouteName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The unique name that identifies this outbound route definition.

#### outboundRouteType

- **Type:** OutboundRouteType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The type of outbound route. The type controls how the route is classified and processed.

## AttributeMappingType Type

Represents the type of attribute mapping used to associate attributes between related records or systems.

## AttributeType Type

Represents an attribute type, used to categorize attributes.

## BotDialog Type

Represents the dialogs in this agent version. This metadata type isn’t returned during a retrieve operation. You can't deploy both dialogs and the messages (`welcomeMessage`, `errorMessage`, or `escalationMessage`) in the same deploy. We recommend using messages instead of dialogs.

### Fields

#### botDialogGroup

- **Type:** string
- **Required:** No
- **Description:** The bot dialog group that contains this bot dialog.

#### botSteps

- **Type:** [BotStep[]](./metadata-botversion.md#botstep-type)
- **Required:** No
- **Description:** The ordered steps that make up this dialog.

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

The name of the intent associated with a dialog.

#### mlIntentTrainingEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Einstein is turned on to train an intent model for the dialog intent (`true`) or turned off for the exact match option (`false`). The default value is `false`.

#### showInFooterMenu

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to show this dialog in the Bot Options menu. The default value is `false`.

## BotInvocationMappingType Type

Represents the type of mapping used for input and output parameters when invoking a bot.

## BotNavigationType Type

Represents the navigation type that defines how a bot moves between steps or dialogs in a conversation flow.

## BotQuickReplyType Type

Represents the type of a quick reply option in a bot conversation flow.

## BotStatusCode Type

Represents a status code that indicates the state or result of a bot interaction or process.

## BotStepConditionOperatorType Type

Represents the operator types used to evaluate conditions in a bot step.

## BotStepType Type

Represents the type of a bot step. The type categorizes the actions or interactions that a bot can perform in a conversation flow.

## BotVariableOperationType Type

Represents the type of operation performed on variables in a bot configuration.

## BotWidgetType Type

Represents the type of widget associated with a bot configuration.

## ConversationDataType Type

Represents the type of data exchanged in a conversation.

## ConversationDefinitionLogicalOperatorType Type

Represents the logical operator type that defines how conditions are combined or evaluated in a conversation flow.

## ConversationInvocableTargetType Type

Represents the type of target that an invocable action can invoke in a conversation.

## ConversationMappingType Type

Represents the type of mapping applied to conversation data.

## ConversationMessageExecutionType Type

Represents the execution type of a conversation message.

## ConversationSystemMessageParamType Type

Represents a parameter type used in conversation system messages.

## ConversationSystemMessageType Type

Represents the type of a conversation system message.

## ConversationVariable Type

Represents a specific piece of data collected from the customer. You can use variables within dialog actions as both inputs and outputs.

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

### Fields

#### collectionType

- **Type:** ConversationVariableCollectionType (enumeration of type string)
- **Required:** No
- **Description:** This field defines whether a variable is designated as a List Variable. Valid value is List.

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
- **Description:** A description of this variable. This value can be used by the Agentforce planner service.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

This name can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

#### includeInPrompt

- **Type:** boolean
- **Required:** No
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

- **Type:** ConversationVariableVisibilityType (enumeration of type string)
- **Required:** No
- **Description:** Determines which components can set this variable. If the visibility is `internal`, the variable can only be set by action outputs. If the visibility is `external`, the variable can also be set by the API.
- **Possible values:**
  - **internal**
  - **external**

## ConversationVariableCollectionType Type

Represents the type of collection variable used in a conversation. The type defines how related variable values are grouped.

## ConversationVariableOperandSourceType Type

Represents the source type of an operand variable in a conversation flow or rule condition.

## ConversationVariableType Type

Represents the type of variable used in a conversation.

## ConversationVariableVisibilityType Type

Represents the visibility type of a conversation variable. The visibility type controls how and where the variable value is exposed.

## ExpressionType Type

Represents the type of expression used to define logical or conditional criteria.

## GenAiAgentVariableType Type

Represents the type of variable used in a generative AI agent configuration.

## GenAiBotToneType Type

Represents a tone type that configures the conversational style or voice of a generative AI bot.

## GenAiLocalPlugin Type

Represents a custom agent topic.

### Fields

#### aiPluginUtterances

- **Type:** [AiPluginUtteranceDef[]](./metadata-aipluginutterancedef.md)
- **Required:** No
- **Description:** Represents one or more AiPluginUtteranceDef components that define sample utterances for this plugin. The utterances help match user input to the plugin's intent.

#### canEscalate

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this plugin can escalate to a higher-level handler or process when it can't fulfill a request on its own (`true`) or not (`false`).

#### description

- **Type:** string
- **Required:** Yes
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### genAiFunctions

- **Type:** [GenAiPluginFunctionDef[]](./metadata-genaiplugin.md#genaipluginfunctiondef-type)
- **Required:** No
- **Description:** Represents one or more GenAiPluginFunctionDef components that define the functions available in this plugin. Each function describes a capability of the plugin.

#### genAiPluginInstructions

- **Type:** [GenAiPluginInstructionDef[]](./metadata-genaiplugininstructiondef.md)
- **Required:** No
- **Description:** Represents one or more GenAiPluginInstructionDef components that provide instructions for how this plugin behaves during execution.

#### language

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The default language of this plugin component, as a language locale string.

#### localDeveloperName

- **Type:** string
- **Required:** No
- **Description:** The locale-specific developer name that identifies this plugin component within its language setting.

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The unique display name of this component.

#### pluginType

- **Type:** PluginType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The type of plugin, which determines how the plugin is categorized and invoked.

#### scope

- **Type:** string
- **Required:** No
- **Description:** The operational scope of this plugin, which defines the context or domain where the plugin applies.

## GenAiPlannerAttrMapping Type

Represents an attribute mapping, which enables you to map the output of one action attribute to the input of another attribute. This mapping enables you to propagate sensitive data safely without relying on untrusted user input.

### Fields

#### attributeName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the attribute being mapped.

#### attributeType

- **Type:** AttributeType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The type of the attribute, as defined by the AttributeType enumeration.

#### constantValue

- **Type:** string
- **Required:** No
- **Description:** A fixed, literal value assigned to the attribute when the mapping uses a constant rather than a dynamic source.

#### mappingTargetName

- **Type:** string
- **Required:** No
- **Description:** The name of the mapping target, which is the destination field or element in the mapping definition.

#### mappingType

- **Type:** AttributeMappingType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The type of mapping applied to the attribute, as defined by the AttributeMappingType enumeration.

## GenAiPlannerFunctionDef Type

Represents an agent topic or action definition.

### Fields

#### genAiCustomizedPlugin

- **Type:** [GenAiLocalPlugin](#genailocalplugin-type)
- **Required:** No
- **Description:** Represents a GenAiLocalPlugin that defines a locally customized plugin configuration for this function definition.

#### genAiFunctionName

- **Type:** string
- **Required:** No
- **Description:** The developer name of the function defined in this component.

#### genAiPluginName

- **Type:** string
- **Required:** No
- **Description:** The name of the plugin associated with this function definition.

## GenAiPlannerRuleExprAsgn Type

Represents a rule-expression assignment to either a topic or an action.

### Fields

#### ruleExpressionName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the rule expression assigned to the target.

#### targetName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the target that the rule expression is assigned to.

#### targetType

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The type of the target that receives the rule expression assignment.

## GenAiPlannerRuleExprCondition Type

Represents a condition for a rule expression.

### Fields

#### leftOperand

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name or identifier of the left operand in the condition expression.

#### leftOperandType

- **Type:** GenAiAgentVariableType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The data type of the left operand, which determines how the condition expression interprets the operand value.

#### operator

- **Type:** GenAiRuleExpressionOperator
- **Required:** Yes
- **Description:** Required.

The comparison or logical operator that defines the relationship between the left and right operands.

#### rightOperandValue

- **Type:** string
- **Required:** No
- **Description:** The literal value of the right operand that the left operand is evaluated against in the condition expression.

## GenAiPlannerRuleExprDef Type

Represents a rule expression, which conditionally locks or unlocks topics and actions based on defined security criteria.

### Fields

#### conditions

- **Type:** [GenAiPlannerRuleExprCondition[]](#genaiplannerruleexprcondition-type)
- **Required:** No
- **Description:** Represents the individual conditions that make up the expression, each defined as a GenAiPlannerRuleExprCondition. You can specify multiple conditions.

#### expression

- **Type:** string
- **Required:** No
- **Description:** The logical formula string that combines the individual conditions with operators such as AND, OR, or NOT to form the complete rule expression.

#### expressionLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The user-facing label for the expression definition.

#### expressionName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The unique developer name that identifies the expression definition.

#### expressionType

- **Type:** ExpressionType (enumeration of type string)
- **Required:** No
- **Description:** The type of the expression, as defined by the ExpressionType enumeration.

## Language Type

Represents a supported language, used to identify and manage language settings across records and configurations.

## OutboundRouteType Type

Represents the type of outbound routing, which defines how outbound communications or interactions are directed.

## PlannerType Type

Represents a type used to classify planners.

## PluginType Type

Represents a plugin type used to categorize plugins.

## SurfaceType Type

Represents a type of surface used to categorize surface-related records.

