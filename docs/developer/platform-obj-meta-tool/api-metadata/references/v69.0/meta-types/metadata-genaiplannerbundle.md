---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41ba536632d2ce9ffcc747c2d68c8b355bb5cb525e7e0fbbcd89dd5d0770f23d
title: GenAiPlannerBundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-genaiplannerbundle.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-genaiplannerbundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5712bcb2e712ec4c36b2dd70006f6059034cd4eb7307a1dc5a7db71b8fa97660
products:
  - Salesforce Platform
---

# GenAiPlannerBundle

Represents a planner for an agent or agent template. It’s a container for all the topics and actions used to interact with a large language model (LLM).

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

GenAiPlannerBundle components have the suffix `.genAiPlannerBundle` and are stored in a subfolder for the agent in the `genAiPlannerBundles` folder.

## Version

Introduced in API version 64.0.

GenAiPlannerBundle replaces GenAiPlanner, which is available in API version 63.0 and earlier.

## Special Access Rules

GenAiPlannerBundle is available only if Agents is enabled in your org.

## Fields

### agentGraph

- **Type:** string
- **Required:** No
- **Description:** The serialized graph definition that describes the structure and flow of the planner's agent logic.

### agentGraphRef

- **Type:** string
- **Required:** No
- **Description:** A reference to an externally defined agent graph for this planner bundle.

### agentScript

- **Type:** string
- **Required:** No
- **Description:** The script that defines the instructional or conversational behavior of the planner's agent.

### attributeMappings

- **Type:** [GenAiPlannerAttrMapping[]](#genaiplannerattrmapping-type)
- **Required:** No
- **Description:** A list of action attribute mappings.

### botTemplate

- **Type:** string
- **Required:** No
- **Description:** If this planner is used by an agent template instead of an agent, this field is the template associated with the planner.

### capabilities

- **Type:** string
- **Required:** No
- **Description:** A set of tags associated with the agent.

### description

- **Type:** string
- **Required:** No
- **Description:** A description explaining the general purpose and domain of the agent.

### genAiFunctions

- **Type:** [GenAiPlannerFunctionDef[]](#genaiplannerfunctiondef-type)
- **Required:** No
- **Description:** A list of agent action definitions, such as a knowledge action, that are not contained in a topic.

### genAiPlugins

- **Type:** [GenAiPlannerFunctionDef[]](#genaiplannerfunctiondef-type)
- **Required:** No
- **Description:** A list of agent topic definitions.

### localActionLinks

- **Type:** [GenAiPlannerFunctionDef[]](#genaiplannerfunctiondef-type)
- **Required:** No
- **Description:** A list of GenAiPlannerFunctionDef components that define locally scoped action links for the planner bundle.

### localTopicLinks

- **Type:** [GenAiPlannerFunctionDef[]](#genaiplannerfunctiondef-type)
- **Required:** No
- **Description:** A list of GenAiPlannerFunctionDef components that define locally scoped topic links for the planner bundle.

### localTopics

- **Type:** [GenAiPlugin[]](./metadata-genaiplugin.md)
- **Required:** No
- **Description:** A list of GenAiPlugin components that define topics local to this planner bundle.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The master label for the planner.

### plannerActions

- **Type:** [GenAiFunction[]](./metadata-genaifunction.md)
- **Required:** No
- **Description:** A list of GenAiFunction components that define the actions available to this planner bundle.

### plannerSurfaces

- **Type:** [AiPlannerSurfaceDef[]](#aiplannersurfacedef-type)
- **Required:** No
- **Description:** A list of AiPlannerSurfaceDef components that define the surfaces on which this planner bundle operates.

### plannerType

- **Type:** PlannerType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. A particular approach to problem solving that is given as prompt instructions to a large language model (LLM).

The supported values are:
- **Possible values:**
  - **AiCopilot__AgileAppDev** — Uses an iterative development strategy to assist with building applications using the LLM. This strategy prompts the LLM to generate modular, testable components based on evolving user input and context. Unlike linear workflows, it supports continuous refinement and feedback loops throughout the development process.
  - **AiCopilot__ReAct** — Uses a reactive reasoning strategy to solve problems with the LLM. This strategy consists of prompting the LLM to generate the next step in response to an event and the current context. It differs from a sequential reasoning engine in that it doesn’t plan more than one step ahead of time.
  - **Atlas__ConcurrentMultiAgentOrchestration** — Uses a unified orchestration strategy to solve problems with the LLM across text and voice agent interactions. This strategy prompts the LLM to plan and execute multiple steps concurrently, coordinating across sub-agents and tools. Unlike single-step reactive strategies, it supports parallel tool calling and multi-agent coordination within a single interaction.

### ruleExpressionAssignments

- **Type:** [GenAiPlannerRuleExprAsgn[]](#genaiplannerruleexprasgn-type)
- **Required:** No
- **Description:** A list of rule expression assignments.

### ruleExpressions

- **Type:** [GenAiPlannerRuleExprDef[]](#genaiplannerruleexprdef-type)
- **Required:** No
- **Description:** A list of rule expressions.

### voiceDefinition

- **Type:** [AiPlannerVoiceDef](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-aiplannervoicedef.md)
- **Required:** No
- **Description:** The AiPlannerVoiceDef component that defines the voice interaction configuration for this planner bundle.

## AiPlannerSurfaceDef Type

Represents a surface definition for an AI planner. It includes the surface identifier, surface type, adaptive response and call recording settings, and outbound route configurations.

### Fields

#### adaptiveResponseAllowed

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether adaptive responses are permitted for this surface definition.

#### callRecordingAllowed

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether call recording is permitted for this surface definition.

#### outboundRouteConfigs

- **Type:** [AiPlannerSurfOtbdRouteDef[]](#aiplannersurfotbdroutedef-type)
- **Required:** No
- **Description:** A list of AiPlannerSurfOtbdRouteDef components that define the outbound routing configurations for this surface definition.

#### surface

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the surface to which this definition applies.

#### surfaceType

- **Type:** SurfaceType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of the surface.

## AiPlannerSurfOtbdRouteDef Type

Represents an outbound route for an AI planner surface, including the route name, route type, and escalation message.

### Fields

#### escalationMessage

- **Type:** string
- **Required:** No
- **Description:** The message used when this outbound route definition triggers an escalation.

#### outboundRouteName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the outbound route.

#### outboundRouteType

- **Type:** OutboundRouteType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of outbound route. This type determines how the route is processed.

## AiPlannerVoiceAvatarDef Type

Represents a voice avatar for an AI planner, including its developer name, label, image URL, replica key, and context.

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### context

- **Type:** string
- **Required:** No
- **Description:** The usage context for the voice avatar, which can affect how the avatar is applied.

#### developerName

- **Type:** string
- **Required:** No
- **Description:** The unique developer name of this component. Used as an API reference and must follow Salesforce identifier rules.

#### imageUrl

- **Type:** string
- **Required:** No
- **Description:** The URL of the image for the voice avatar.

#### label

- **Type:** string
- **Required:** No
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

#### replicaKey

- **Type:** AvatarReplicaKeyType (enumeration of type string)
- **Required:** No
- **Description:** The type of replica key that identifies the avatar replica for this voice avatar.

## AttributeMappingType Type

Represents the target type of an attribute mapping.

## AttributeType Type

Represents the type of an attribute in an attribute mapping.

## AvatarReplicaKeyType Type

Represents the type of replica key for a voice avatar.

## ExpressionType Type

Represents the type of a rule expression.

## GenAiAgentVariableType Type

Represents the type of a variable in an agent.

## GenAiLocalPlugin Type

Represents a custom agent topic.

### Fields

#### aiPluginUtterances

- **Type:** [AiPluginUtteranceDef[]](./metadata-aipluginutterancedef.md)
- **Required:** No
- **Description:** A list of utterances that can be used to pick a topic during runtime.

#### canEscalate

- **Type:** boolean
- **Required:** No
- **Description:** Determines whether this topic is applicable for escalation to a rep.

#### description

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The description of the topic.

#### genAiFunctions

- **Type:** [GenAiPluginFunctionDef[]](./metadata-genaiplugin.md#genaipluginfunctiondef-type)
- **Required:** No
- **Description:** A list of functions in the topic.

#### genAiPluginInstructions

- **Type:** [GenAiPluginInstructionDef[]](./metadata-genaiplugininstructiondef.md)
- **Required:** No
- **Description:** A list of instructions in the topic.

#### language

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The language of the topic.

#### localDeveloperName

- **Type:** string
- **Required:** No
- **Description:** The developer name of the local plugin.

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The master label for the topic.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Represents the API name of the topic. This name must be unique across all custom and customized topics. Can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

#### pluginType

- **Type:** PluginType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

Values are:
- **Possible values:**
  - **Topic**
  - **APICustomTopic**

#### scope

- **Type:** string
- **Required:** No
- **Description:** A specific job description for a topic.

## GenAiPlannerAttrMapping Type

Represents an attribute mapping, which enables you to map the output of one action attribute to the input of another attribute. This mapping enables you to propagate sensitive data safely without relying on untrusted user input.

### Fields

#### attributeName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The attribute name in the format: `Namespace.TopicName.ActionName.AttributeName`.

#### attributeType

- **Type:** AttributeType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The attribute type. Values are:
- **Possible values:**
  - **CustomPluginFunctionAttribute** — Map to a custom action input or output
  - **StandardPluginFunctionInput** — Map to a standard action input
  - **StandardPluginFunctionOutput** — Map output to a variable

#### constantValue

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

#### mappingTargetName

- **Type:** string
- **Required:** No
- **Description:** The target name for the attribute mapping.

#### mappingType

- **Type:** AttributeMappingType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The target type. Values are:
- **Possible values:**
  - **ActionAttribute**
  - **Constant**
  - **Variable**
  - **ContextVariable**

## GenAiPlannerFunctionDef Type

Represents an agent topic or action definition.

### Fields

#### genAiCustomizedPlugin

- **Type:** [GenAiLocalPlugin](#genailocalplugin-type)
- **Required:** No
- **Description:** A list of custom agent topics.

#### genAiFunctionName

- **Type:** string
- **Required:** No
- **Description:** The name of the agent action.

#### genAiPluginName

- **Type:** string
- **Required:** No
- **Description:** The name of the agent topic.

## GenAiPlannerRuleExprAsgn Type

Represents a rule-expression assignment to either a topic or an action.

### Fields

#### ruleExpressionName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the rule expression.

#### targetName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The target of the assignment, which is a `Namespace.TopicName.ActionName` or a `TopicName`.

#### targetType

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of the target. Values are:
- **Possible values:**
  - **Function** — A knowledge action
  - **Plugin** — A topic
  - **PluginFunction** — An action in a topic

## GenAiPlannerRuleExprCondition Type

Represents a condition for a rule expression.

### Fields

#### leftOperand

- **Type:** string
- **Required:** Yes
- **Description:** Required. The left operand in the expression.

#### leftOperandType

- **Type:** GenAiAgentVariableType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type for the left operand. Values are:
- **Possible values:**
  - **Variable**
  - **ContextVariable**
  - **Attribute**

#### operator

- **Type:** GenAiRuleExpressionOperator (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The operator in the expression. Values are:
- **Possible values:**
  - **equal**
  - **greaterThan**
  - **greaterThanOrEqual**
  - **lessThan**
  - **lessThanOrEqual**
  - **notEqual**
  - **isEmpty**
  - **isNotEmpty**

#### rightOperandValue

- **Type:** string
- **Required:** No
- **Description:** The value for the right operand.

## GenAiPlannerRuleExprDef Type

Represents a rule expression, which conditionally locks or unlocks topics and actions based on defined security criteria.

### Fields

#### conditions

- **Type:** [GenAiPlannerRuleExprCondition[]](#genaiplannerruleexprcondition-type)
- **Required:** No
- **Description:** A list of conditions for a rule expression.

#### expression

- **Type:** string
- **Required:** No
- **Description:** An expression with the combined conditions.

#### expressionLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The expression label.

#### expressionName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The expression name.

#### expressionType

- **Type:** ExpressionType (enumeration of type string)
- **Required:** No
- **Description:** The expression type. Values are:
- **Possible values:**
  - **handlebars** — Reserved for future use
  - **sel** — Salesforce Expression Language, as used in formula fields

## OutboundRouteType Type

Represents the type of an outbound route.

## PlannerAttrMappingType Type

Represents the type of a planner attribute mapping.

## PlannerFunctionInvocableTargetType Type

Represents the type of target for an invocable action in a planner.

## PlannerType Type

Represents the type of a planner.

## PluginType Type

Represents the type of a plugin.

## SurfaceType Type

Represents the type of a surface.

## Declarative Metadata Sample Definition

Here’s an example of a GenAiPlannerBundle component.

```
<?xml version="1.0" encoding="UTF-8"?>
<GenAiPlannerBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <attributeMappings>
        attributeName>SvcCopilotTmpl__CaseManagement.SvcCopilotTmpl__CreateCaseEnhancedData.verifiedCustomerID</attributeName>
        <attributeType>StandardPluginFunctionInput</attributeType>
        <mappingTargetName>VerifiedCustomerId</mappingTargetName>
        <mappingType>Variable</mappingType>
    </attributeMappings>
    <attributeMappings>
        <attributeName>SvcCopilotTmpl__CaseManagement.SvcCopilotTmpl__GetCasesForVerifiedContact.verifiedContactID</attributeName>
        <attributeType>StandardPluginFunctionInput</attributeType>
        <mappingTargetName>VerifiedCustomerId</mappingTargetName>
        <mappingType>Variable</mappingType>
    </attributeMappings>
    <attributeMappings>
        <attributeName>SvcCopilotTmpl__CaseManagement.SvcCopilotTmpl__GetCaseByVerifiedCaseNumber.verifiedContactID</attributeName>
        <attributeType>StandardPluginFunctionInput</attributeType>
        <mappingTargetName>VerifiedCustomerId</mappingTargetName>
        <mappingType>Variable</mappingType>
    </attributeMappings>
    <attributeMappings>
        <attributeName>SvcCopilotTmpl__ServiceCustomerVerification.SvcCopilotTmpl__SendEmailVerificationCode.authenticationKey</attributeName>
        <attributeType>StandardPluginFunctionOutput</attributeType>
        <mappingTargetName>authenticationKey</mappingTargetName>
        <mappingType>Variable</mappingType>
    </attributeMappings>
    <attributeMappings>
        <attributeName>SvcCopilotTmpl__ServiceCustomerVerification.SvcCopilotTmpl__SendEmailVerificationCode.customerId</attributeName>
        <attributeType>StandardPluginFunctionOutput</attributeType>
        <mappingTargetName>customerId</mappingTargetName>
        <mappingType>Variable</mappingType>
    </attributeMappings>
    <attributeMappings>
        <attributeName>SvcCopilotTmpl__ServiceCustomerVerification.SvcCopilotTmpl__SendEmailVerificationCode.customerType</attributeName>
        <attributeType>StandardPluginFunctionOutput</attributeType>
        <mappingTargetName>customerType</mappingTargetName>
        <mappingType>Variable</mappingType>
    </attributeMappings>
    <attributeMappings>
        <attributeName>SvcCopilotTmpl__ServiceCustomerVerification.SvcCopilotTmpl__VerifyCustomer.authenticationKey</attributeName>
        <attributeType>StandardPluginFunctionInput</attributeType>
        <mappingTargetName>authenticationKey</mappingTargetName>
        <mappingType>Variable</mappingType>
    </attributeMappings>
    <attributeMappings>
        <attributeName>SvcCopilotTmpl__ServiceCustomerVerification.SvcCopilotTmpl__VerifyCustomer.customerId</attributeName>
        <attributeType>StandardPluginFunctionInput</attributeType>
        <mappingTargetName>customerId</mappingTargetName>
        <mappingType>Variable</mappingType>
    </attributeMappings>
    <attributeMappings>
        <attributeName>SvcCopilotTmpl__ServiceCustomerVerification.SvcCopilotTmpl__VerifyCustomer.customerType</attributeName>
        <attributeType>StandardPluginFunctionInput</attributeType>
        <mappingTargetName>customerType</mappingTargetName>
        <mappingType>Variable</mappingType>
    </attributeMappings>
    <attributeMappings>
        <attributeName>SvcCopilotTmpl__ServiceCustomerVerification.SvcCopilotTmpl__VerifyCustomer.isVerified</attributeName>
        <attributeType>StandardPluginFunctionOutput</attributeType>
        <mappingTargetName>isVerified</mappingTargetName>
        <mappingType>Variable</mappingType>
    </attributeMappings>
    <attributeMappings>
        <attributeName>SvcCopilotTmpl__ServiceCustomerVerification.SvcCopilotTmpl__VerifyCustomer.customerId</attributeName>
        <attributeType>StandardPluginFunctionOutput</attributeType>
        <mappingTargetName>VerifiedCustomerId</mappingTargetName>
        <mappingType>Variable</mappingType>
    </attributeMappings>
    <attributeMappings>
        <attributeName>SvcCopilotTmpl__AccountManagement.SvcCopilotTmpl__ResetSecurePassword.verifiedContactID</attributeName>
        <attributeType>StandardPluginFunctionInput</attributeType>
        <mappingTargetName>VerifiedCustomerId</mappingTargetName>
        <mappingType>Variable</mappingType>
    </attributeMappings>
    <attributeMappings>
        <attributeName>SvcCopilotTmpl__AccountManagement.SvcCopilotTmpl__UpdateVerifiedContact.verifiedContactID</attributeName>
        <attributeType>StandardPluginFunctionInput</attributeType>
        <mappingTargetName>VerifiedCustomerId</mappingTargetName>
        <mappingType>Variable</mappingType>
    </attributeMappings>
    <description>Deliver personalized customer interactions with an autonomous AI agent. Agentforce Service Agent intelligently supports your customers with common inquiries and escalates complex issues.</description>
    <genAiFunctions>
        <genAiFunctionName>EmployeeCopilot__AnswerQuestionsWithKnowledge</genAiFunctionName>
    </genAiFunctions>
    <genAiPlugins>
        <genAiPluginName>SvcCopilotTmpl__AccountManagement</genAiPluginName>
    </genAiPlugins>
    <genAiPlugins>
        <genAiPluginName>SvcCopilotTmpl__CaseManagement</genAiPluginName>
    </genAiPlugins>
    <genAiPlugins>
        <genAiPluginName>SvcCopilotTmpl__Escalation</genAiPluginName>
    </genAiPlugins>
    <genAiPlugins>
        <genAiPluginName>SvcCopilotTmpl__GeneralFAQ</genAiPluginName>
    </genAiPlugins>
    <genAiPlugins>
        <genAiPluginName>SvcCopilotTmpl__ServiceCustomerVerification</genAiPluginName>
    </genAiPlugins>
    <masterLabel>ASA Template Base</masterLabel>
    <plannerType>AiCopilot__ReAct</plannerType>
    <ruleExpressionAssignments>
        <ruleExpressionName>Verified_User</ruleExpressionName>
        <targetName>SvcCopilotTmpl__AccountManagement</targetName>
        <targetType>Plugin</targetType>
    </ruleExpressionAssignments>
    <ruleExpressionAssignments>
        <ruleExpressionName>Verified_User</ruleExpressionName>
        <targetName>SvcCopilotTmpl__CaseManagement</targetName>
        <targetType>Plugin</targetType>
    </ruleExpressionAssignments>
    <ruleExpressions>
        <conditions>
            <leftOperand>isVerified</leftOperand>
            <leftOperandType>Variable</leftOperandType>
            <operator>equal</operator>
            <rightOperandValue>true</rightOperandValue>
        </conditions>
        <expression>Verified_User</expression>
        <expressionLabel>Verified User</expressionLabel>
        <expressionName>Verified_User</expressionName>
        <expressionType>sel</expressionType>
    </ruleExpressions>
</GenAiPlannerBundle>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <types>
      <members>*</members>
      <name>GenAiPlannerBundle</name>
   </types>
   <version>64.0</version>
</Package>
```

## Usage

In Winter ‘26 orgs and later, use GenAiPlannerBundle to retrieve topics and actions created in an agent. To retrieve global topics and actions, or those created in the Asset Library, use [GenAiPlugin](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-genaiplugin.md) and [GenAiFunction](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-genaifunction.md).

In Summer ‘25 orgs and earlier, deploy topic and action metadata using [GenAiPlugin](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-genaiplugin.md) and [GenAiFunction](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-genaifunction.md).

When deploying topic or action metadata to a Summer '25 (version 64.0) org, retrieve the metadata using Metadata API version 64.0, even if your source org is Winter '26 or later (version 65.0). For Winter `26 and later, use Metadata API version 65.0 and later.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

