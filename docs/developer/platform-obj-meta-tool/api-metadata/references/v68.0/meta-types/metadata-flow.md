---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a74007fb35e4a4fdfed03cad4e59b18642add2460a230f9a6d7ac0680790c159
title: Flow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-flow.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd86e970d6d5ea46b5cf296e2dc3d1f3cc82fec170a01b209faf5ce2ce7b0b43
products:
  - Salesforce Platform
---
# Flow

Represents the metadata associated with a flow that encompasses the flow's structure, logic, and run-time behavior. It allows you to build dynamic applications that guide users through interactive screens, automate processes, and connect with various Salesforce and external services. This includes managing data operations like creating, updating, or deleting records, handling complex decisions, looping through collections, and invoking actions like Apex or external services to extend functionality. A flow contains options for API versioning, various execution environments, and detailed configuration of elements to design powerful automation solutions.

**important:** Where possible, we changed non-inclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

Here are the limitations related to how you can use Metadata API to work with flows:

- You can’t use Metadata API to access a flow installed from a managed package unless the flow is a template.
- Spaces in a flow file name can lead to errors when you deploy the flow. You can include spaces at the beginning or end of a name, but these spaces are removed when you deploy the flow.
- You can deploy changes to an active flow if in a non-production org, such as a scratch or sandbox org. To deploy changes in a production org, you must enable the **Deploy processes and flows as active** preference. After you deploy changes to an active flow, the flow’s detail page shows a new flow version that’s active. The new version includes your changes.
- You can delete a flow version if it isn’t active and doesn’t have any paused interviews. If the flow version has paused interviews, wait for those interviews to resume and finish, or delete them.

**warning:** Don’t edit the metadata of retrieved Process Builder processes, such as flow components whose processType is `Workflow` or `InvocableProcess`. If you deploy process metadata that you edited, you can’t open the process in the target org.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Flows are stored in the `Flow` directory of the corresponding package directory. The file name matches the flow’s unique full name, and the extension is `.flow`.

## Version

The flow Metadata API is available in API version 24.0 and later.

## Fields

### accessType

- **Type:** FlowAccessType (enumeration of type string)
- **Required:** No

### actionCalls

- **Type:** [FlowActionCall[]](#flowactioncall-type)
- **Required:** No
- **Introduced:** API version 31.0
- **Description:** An array of nodes that defines calls to action.

### apexPluginCalls

- **Type:** [FlowApexPluginCall[]](#flowapexplugincall-type)
- **Required:** No
- **Description:** An array of nodes that defines calls to Apex plug-ins.

### apiVersion

- **Type:** double
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** The API version that defines the execution behavior of the flow. Flows created before API version 50.0 show an API version of 0 on the Flows list view in Setup. To show the correct API version number, create another version of the flow, and set the API version for running the flow to 49.0 or later.

### areMetricsLoggedToDataCloud

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Indicates whether the flow's metrics are logged to Data Cloud. The default value is `false`.

### assignments

- **Type:** [FlowAssignment[]](#flowassignment-type)
- **Required:** No
- **Description:** An array of assignment nodes.

### choices

- **Type:** [FlowChoice[]](#flowchoice-type)
- **Required:** No
- **Description:** An array of static choice options.

### collectionFilterCriteria

- **Type:** [FlowCollectionFilterCriteria[]](#flowcollectionfiltercriteria-type)
- **Required:** No
- **Description:** Reserved for future use.

### collectionProcessors

- **Type:** [FlowCollectionProcessor[]](#flowcollectionprocessor-type)
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** An array of nodes that process collections.

### constants

- **Type:** [FlowConstant[]](#flowconstant-type)
- **Required:** No
- **Description:** An array of constants.

### customErrors

- **Type:** [FlowCustomError[]](#flowcustomerror-type)
- **Required:** No
- **Description:** An array of custom errors.

### customProperties

- **Type:** [FlowCustomProperty[]](#flowcustomproperty-type)
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** An array of custom properties that specify flow properties such as the option to show a progress indicator in a screen flow.

### dataLookups

- **Type:** [FlowDataLookup[]](#flowdatalookup-type)
- **Required:** No

### dataSpace

- **Type:** string
- **Required:** No

### decisions

- **Type:** [FlowDecision[]](#flowdecision-type)
- **Required:** No
- **Description:** An array of decision nodes.

### description

- **Type:** string
- **Required:** No
- **Description:** Description of the flow.

### dynamicChoiceSets

- **Type:** [FlowDynamicChoiceSet[]](#flowdynamicchoiceset-type)
- **Required:** No
- **Description:** An array that constructs a set of choice options based on a database lookup.

### ends

- **Type:** [FlowEnd[]](#flowend-type)
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** An array of end nodes.

### environments

- **Type:** FlowEnvironment (enumeration of type string)[]
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** The environment in which the flow can run.
- **Possible values:**
  - **Default** — The flow can run from a Visualforce component, Lightning page, flow action, or custom Aura component.
  - **Offline** — The flow can run only offline. Flow types that support offline flows must set this value. This value is available in API version 62.0 and later.
  - **Slack** — The flow can run in Slack and the default environment. You specify the Slack flow environment when you save the flow.

### exitRules

- **Type:** [FlowExitRule[]](#flowexitrule-type)
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** An array of exit rules that determine when to end the flow for a user in a segment-triggered flow.

### experiments

- **Type:** [FlowExperiment[]](#flowexperiment-type)
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** An array of experiments.

### formulas

- **Type:** [FlowFormula[]](#flowformula-type)
- **Required:** No
- **Description:** An array of formulas.

### fullName

- **Type:** string
- **Required:** No
- **Description:** Required. Inherited from the Metadata component. Name of the file in Metadata API.

A unique name for the flow that contains only underscores and alphanumeric characters. The name must be unique across the org, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

To deploy or retrieve a version, you can specify the version number. For example, `sampleFlow-3` specifies version 3 of the flow whose unique name is sampleFlow. If you don’t specify a version number, the flow is the latest version.

In API version 43.0 and earlier, this field included the version number. In API version 44 and later, this field no longer includes the version number.

### groups

- **Type:** [FlowNodeGroup[]](#flownodegroup-type)
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** An array of group nodes.

### interviewLabel

- **Type:** string
- **Required:** No
- **Description:** Label for the interview. This label helps users and administrators differentiate interviews from the same flow.

In the user interface, this label appears in the Paused Flow Interviews component on the user’s Home tab and in the list of paused flow interviews in Setup.

### isAdditionalPermissionRequiredToRun

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Override the default behavior and restrict access to enabled profiles or permission sets by setting this property to `true`. The default value is `false`.

### isOverridable

- **Type:** boolean
- **Required:** No

### isTemplate

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 45.0
- **Description:** Indicates whether the process or flow is a template. The default value is `false`. When installed from managed packages, subscribers can’t view or clone processes or flows because of intellectual property (IP) protection. But when those processes and flows are templates, subscribers can open them in a builder, clone them, and customize the clones.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label for the flow.

### loops

- **Type:** [FlowLoop[]](#flowloop-type)
- **Required:** No
- **Introduced:** API version 30.0
- **Description:** An array of nodes for iterating through collections.

### migratedFromWorkflowRuleName

- **Type:** string
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** The name of the workflow rule that the flow was migrated from.

### orchestratedStages

- **Type:** [FlowOrchestratedStage[]](#floworchestratedstage-type)
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** An array of stage nodes in an orchestration.

### overriddenFlow

- **Type:** string
- **Required:** No

### processMetadataValues

- **Type:** [FlowMetadataValue[]](#flowmetadatavalue-type)
- **Required:** No
- **Introduced:** API version 31.0
- **Description:** Metadata values for the flow.

### processType

- **Type:** FlowProcessType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** The type of the flow, as determined by the active version, or the latest version, if there’s no active version.

Across flow versions, you can change the type only from `Flow` to `AutoLaunchedFlow` or vice versa. Before you change the flow type, make sure that the flow contains only the elements, resources, and functionality that the new flow type supports.

These values are reserved for future or Salesforce internal use.

This field is available in API version 31.0 and later.
- **Possible values:**
  - **ActionableEventManagementFlow** — A flow that triggers an actionable event orchestration process in the background and automatically executes different types of actions based on the event type. This value is available in API version 62.0 and later.
  - **ActionCadenceAutolaunchedFlow** — A flow that’s executed when a user completes a cadence step. This value is available in API version 56.0 and later.
  - **ActionCadenceStepFlow** — A screen flow used as a cadence step. This value is available in API version 56.0 and later.
  - **ActivityObjectMatchingFlow** — A flow that launches when Einstein Activity Capture detects and captures a new activity, such as an email. This type of flow runs in the background without user interaction. This value is available with Sync Email as Salesforce Activity in API version 64.0 and later.
  - **Appointments** — A flow for Lightning Scheduler. This value is available in API version 44.0 and later.
  - **ApprovalWorkflow**
  - **AutoLaunchedFlow** — A flow that doesn’t require user interaction.
  - **CheckoutFlow** — A flow used in Lightning B2B Commerce to create a checkout in a store. This value is available in API version 48.0 and later.
  - **ContactRequestFlow** — A flow that lets customers request to be contacted by customer support. This flow is used to create contact request records. This value is available in API version 45.0 and later.
  - **CustomerLifecycle** — A Salesforce Surveys flow that lets you associate survey questions with different stages in customer lifecycles. This value is available in API version 49.0 and later and only when the Customer Lifecycle Designer license is enabled.
  - **CustomEvent** — A process that is invoked when it receives a platform event message. In the UI, it’s an event process. This value is available in API version 41.0 and later.
  - **DataCaptureFlow** — In the UI, Data Capture flows configure the Form tab in the Field Service mobile app. When the Data Capture flow is launched, its Flow metadata is publicly available in JavaScript format. This value is available in API version 62.0 and later.
  - **DcvrFrameworkDataCaptureFlow** — A screen flow that presents assessment questions from Discovery Framework. Launches when invoked by a user on a mobile device. This type of flow collects or displays information, requires user interaction, and works offline or online. This value is available in API version 62.0 and later.
  - **EvaluationFlow** — A flow for evaluating custom entry and exit conditions in an orchestration. Uses the `isOrchestrationConditionMet` output variable and discards values from any other output variables. This value is available in API version 54.0 and later.
  - **FieldServiceMobile** — A flow for the Field Service mobile app. This value is available in API version 39.0 and later.
  - **FieldServiceWeb** — A flow for embedded Appointment Booking. Its UI label is Field Service Embedded Flow. This value is available in API version 41.0 and later.
  - **Flow** — A flow that requires user interaction because it contains one or more screens or local actions, choices, or dynamic choices. In the UI and Salesforce Help, it’s a screen flow. Screen flows can be launched from the UI, such as with a flow action, Lightning page, or web tab.
  - **FSCLending** — A flow for Financial Services Cloud Mortgage. This value is available in API version 46.0 and later.
  - **IdentityUserRegistrationFlow** — A flow to handle user registration and updates for single sign-on with the authentication provider framework. Available in API version 64.0 and later.
  - **IndicatorResultFlow** — A flow for Outcome Management that calculates and creates indicator results for a selected indicator performance period. This value is available with the Outcome Management license in API version 60.0 and later.
  - **IndividualObjectLinkingFlow** — A flow that associates individuals with interactions such as voice calls, messaging sessions, or case-related emails. This value is available in API version 58.0 and later.
  - **InvocableProcess** — A process that another process or the Invocable Actions resource in REST API invokes. This value is available in API version 38.0 and later.
  - **Journey** — An audience-driven flow for Marketing Cloud. This value is available in API version 57.0 and later.
  - **LoginFlow**
  - **LoyaltyManagementFlow** — A flow for the Loyalty Management app that’s invokable by loyalty program processes. This value is available in API version 54.0 and later.
  - **Orchestrator** — An orchestration that organizes flows into groups of steps contained in a series of stages. This value is available in API version 53.0 and later.
  - **PromptFlow** — A flow for Prompt Builder. Pass data between Prompt Builder and the flow. This value is available in API version 60.0 and later.
  - **RecommendationStrategy** — Build recommendations for your users. A recommendation launches its assigned flow. This value is available in API version 54.0 and later. See [Flow Builder Strategies](https://help.salesforce.com/s/articleView?id=platform.nba_building_flow_builder_strategy.htm&type=5).
  - **RoutingFlow** — A flow for Salesforce Omni-Channel routing and other business logic. This value is available in API version 52.0 and later.
  - **Survey** — A flow for Salesforce Surveys. From the UI, this type of flow is created in Survey Builder. This value is available in API version 42.0 and later.
  - **SurveyEnrich** — A Salesforce Surveys flow that uses the Survey Data Mapper. From the UI, this type of flow is created in the Survey Builder and requires an associated survey flow type. This value is available in API version 49.0 or later and only when the Customer Lifecycle Designer license is enabled.
  - **Workflow** — A process that is invoked when a record is created or edited. In the UI and Salesforce Help, it’s a record change process.
  - **ActionPlan**
  - **AppProcess**
  - **CartAsyncFlow**
  - **DigitalForm**
  - **JourneyBuilderIntegration**
  - **ManagedContentFlow**
  - **OrchestrationFlow**
  - **SalesEntryExperienceFlow**
  - **TransactionSecurityFlow**
  - **UserProvisioningFlow**

### recordCreates

- **Type:** [FlowRecordCreate[]](#flowrecordcreate-type)
- **Required:** No
- **Description:** An array of nodes for creating records in the database.

### recordDeletes

- **Type:** [FlowRecordDelete[]](#flowrecorddelete-type)
- **Required:** No
- **Description:** An array of nodes for deleting records in the database.

### recordLookups

- **Type:** [FlowRecordLookup[]](#flowrecordlookup-type)
- **Required:** No
- **Description:** An array of nodes for looking up records in the database.

### recordRollbacks

- **Type:** [FlowRecordRollback[]](#flowrecordrollback-type)
- **Required:** No
- **Introduced:** API version 52.0
- **Description:** An array of nodes for rolling back transactions in the screen flow.

### recordUpdates

- **Type:** [FlowRecordUpdate[]](#flowrecordupdate-type)
- **Required:** No
- **Description:** An array of nodes for updating records in the database.

### runInMode

- **Type:** FlowRunInMode (enumeration of type string)
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** The context that the flow runs in.
- **Possible values:**
  - **DefaultMode** — How the flow is launched determines whether the flow runs in user context or in system context. In the UI, this value appears as **User or System Context—Depends on How Flow is Launched**.
  - **SystemModeWithSharing** — The flow respects org-wide default settings, role hierarchies, sharing rules, manual sharing, teams, and territories. The flow doesn’t respect object permissions, field-level access, or other permissions of the running user. In the UI, this value appears as **System Context with Sharing—Enforces Record-Level Access**.
  - **SystemModeWithoutSharing—** — The flow can access all data. In the UI, this value appears as **System Context without Sharing—Access All Data**. This value is available in API version 49.0 and later.
  - **UserMode** — The flow runs with the user's security context explicitly enforced, without inheriting sharing settings from the calling context. In the UI, this value appears as **User Context—Enforces User Permissions**. This value is available in API version 68.0 and later.

### screens

- **Type:** [FlowScreen[]](#flowscreen-type)
- **Required:** No
- **Description:** An array of screen nodes.

### segment

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

### sourceTemplate

- **Type:** string
- **Required:** No

### stages

- **Type:** [FlowStage[]](#flowstage-type)
- **Required:** No
- **Introduced:** API version 42.0
- **Description:** An array of stage resources that you can use throughout the flow.

### start

- **Type:** [FlowStart](#flowstart-type)
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** The flow’s Start element, which specifies how and when the flow starts.

### startElementReference

- **Type:** string
- **Required:** No
- **Description:** Specifies which node or element is the starting point in the flow.

This field isn’t used in flows created or saved in Flow Builder in Winter ’20 and later. Those flows use the `start` field instead to specify how the flow starts.

### status

- **Type:** FlowVersionStatus (enumeration of type string)
- **Required:** No
- **Description:** The activation status of the flow.
- **Possible values:**
  - **Active**
  - **Draft** — In the UI, this status appears as `Inactive`.
  - **Obsolete** — In the UI, this status appears as `Inactive`.
  - **InvalidDraft** — In the UI, this status appears as `Draft`.
  - **UnderReview** — In the UI, this status appears as `Under Review`.

### steps

- **Type:** [FlowStep[]](#flowstep-type)
- **Required:** No
- **Description:** An array of step nodes.

### subflows

- **Type:** [FlowSubflow[]](#flowsubflow-type)
- **Required:** No
- **Introduced:** API version 25.0
- **Description:** An array of subflows.

### textTemplates

- **Type:** [FlowTextTemplate[]](#flowtexttemplate-type)
- **Required:** No
- **Description:** An array of text templates.

### timeZoneSidKey

- **Type:** string
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** The ID that defines the time zone in which the flow runs.

### transforms

- **Type:** [FlowTransform[]](#flowtransform-type)
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** An array of data transformations.

### triggerOrder

- **Type:** int
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** The run order of a record-triggered flow, from 1 to 2,000. See [Guidelines for Defining the Run Order of Record-Triggered Flows for an Object](https://help.salesforce.com/s/articleView?id=flow_concepts_trigger_guidelines.htm&type=5&language=en_US) in Salesforce Help.

### variables

- **Type:** [FlowVariable[]](#flowvariable-type)
- **Required:** No
- **Description:** An array of variable definitions.

### waits

- **Type:** [FlowWait[]](#flowwait-type)
- **Required:** No
- **Introduced:** API version 32.0
- **Description:** An array of wait nodes.

## FlowActionCall Type

Defines a call to an action from the flow.

This metadata type is available in API version 31.0 and later.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

### Fields

#### actionCallPaths

- **Type:** [FlowActionCallPath[]](#flowactioncallpath-type)
- **Required:** No
- **Description:** Reserved for future use.

#### actionName

- **Type:** string
- **Required:** No
- **Description:** Required. Name for the action. Must be unique across actions with the same `actionType`.

#### actionType

- **Type:** [InvocableActionType (enumeration of type string)](#invocableactiontype-type)
- **Required:** No
- **Description:** Required. See [InvocableActionType](#invocableactiontype-type).

#### connector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute after this action call.

#### dataTypeMappings

- **Type:** [FlowDataTypeMapping[]](#flowdatatypemapping-type)
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** An array of data type mappings for input and output values that have the generic sObject data type.

#### einsteinDecidePath

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

#### faultConnector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute if the action call results in an error.

#### flowTransactionModel

- **Type:** FlowTransactionModel (enumeration of type string)
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** Required. Specifies the transactional model for flows that execute invocable actions.
- **Possible values:**
  - **Automatic** — Creates a transaction if the invocable action supports it and there’s pending DML.
  - **CurrentTransaction** — Keeps the invocable action running in the same transaction.
  - **NewTransaction** — Creates a transaction before the invocable action is executed.

#### inputParameters

- **Type:** [FlowActionCallInputParameter[]](#flowactioncallinputparameter-type)
- **Required:** No
- **Description:** An array of input parameters from the flow to the action.

#### isWaitUntilCompleted

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Specifies whether to pause the flow until the action is completed.

#### nameSegment

- **Type:** string
- **Required:** No
- **Version:** This field is available in API version 58.0 to 61.0.

This field is deprecated in API version 62.0 and later.
- **Description:** Specifies the name of the versioned action. Supported only when nameSegment is specified.

#### offset

- **Type:** int
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Specify the number of months, days, hours, or minutes to pause the flow while it waits for the action to be completed.

#### offsetUnit

- **Type:** FlowScheduledPathOffsetUnit (enumeration of type string)
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Specify the time unit used to wait when the async action executes.
- **Possible values:**
  - **Months**
  - **Days**
  - **Hours**
  - **Minutes**

#### outputParameters

- **Type:** [FlowActionCallOutputParameter[]](#flowactioncalloutputparameter-type)
- **Required:** No
- **Description:** An array of output parameters from the action to the flow.

#### storeOutputAutomatically

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether the action’s output parameters are automatically available in the flow without creating any variables. When the value is `true`, you can reference an output parameter by specifying the API name of the Action element in the flow. The default value is `false`. When the value is `false`, create variables manually to store output values from the action.

#### timeoutConnector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Specifies which node to execute if an async action execution is timed out.

#### timeoutPathUsage

- **Type:** FlowActionCallTimeoutPath (enumeration of type string)
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** Include or exclude a timeout path for an asynchronous action in a flow.
- **Possible values:**
  - **DisableTimeoutPath**
  - **EnableTimeoutPath**

#### versionSegment

- **Type:** int
- **Required:** No
- **Version:** This field is available in API version 58.0 to 61.0.

This field is deprecated in API version 62.0 and later.
- **Description:** Specifies the version of the versioned action. By default, the value is 1. Supported only when versionSegment is specified.

#### versionString

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

## FlowActionCallInputParameter Type

Defines an input parameter from the flow to the action. This metadata type is available in API version 31.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Unique name for the input parameter.

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** Defines the value of the input parameter.

## FlowActionCallOutputParameter Type

Defines an output parameter from the action to the flow. This metadata type is available in API version 31.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### assignToReference

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the variable that you want to assign the target output value to.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Unique name for the output parameter.

## FlowActionCallPath Type

A path determines which node of the flow is executed after the Einstein Decision element. A path defines and links to the subsequent node. This metadata type is available in API version 63.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### connector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** Yes
- **Description:** Required. Which node to execute after completing the current node.

#### pathName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Unique name for the path.

## FlowApexPluginCall Type

Defines a call to an Apex plug-in from the flow.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

### Fields

#### apexClass

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the Apex class.

#### connector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute after this Apex plug-in call.

#### faultConnector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute if the Apex plug-in call results in an error.

#### inputParameters

- **Type:** [FlowApexPluginCallInputParameter[]](#flowapexplugincallinputparameter-type)
- **Required:** No
- **Description:** An array of input parameters from the flow to the Apex plug-in.

#### outputParameters

- **Type:** [FlowApexPluginCallOutputParameter[]](#flowapexplugincalloutputparameter-type)
- **Required:** No
- **Description:** An array of output parameters from the Apex plug-in to the flow.

## FlowApexPluginCallInputParameter Type

Defines an input parameter from the flow to the Apex plug-in.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Unique name for the input parameter.

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** Defines the value of the input parameter.

## FlowApexPluginCallOutputParameter Type

Defines an output parameter from the Apex plug-in to the flow.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### assignToReference

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the variable that you want to assign the target output value to.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Unique name for the output parameter.

## FlowAssignment Type

Defines an assignment node that can dynamically change the value of a variable in the flow.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

### Fields

#### assignmentItems

- **Type:** [FlowAssignmentItem[]](#flowassignmentitem-type)
- **Required:** No
- **Description:** An array of assignment operations that’s executed in the given order, starting from the index 0.

#### connector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute after this assignment node.

## FlowAssignmentItem Type

Defines an operation to apply to a variable.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### assignToReference

- **Type:** string
- **Required:** No
- **Description:** Specifies the variable that you want to assign the target output value to.

#### operator

- **Type:** [FlowAssignmentOperator (enumeration of type string)](#flowassignmentoperator-type)
- **Required:** No
- **Description:** Operation to apply to the variable reference in the `assignToReference` field. For valid values, see [FlowAssignmentOperator](#flowassignmentoperator-type).

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** Defines the value that you want the operator to apply to the variable reference in the `assignToReference` field.

## FlowAssignmentOperator Type

An enumeration of type string that specifies the operation to apply to the variable in the `assignToReference` field. See “[Flow Operators in Assignment Elements](https://help.salesforce.com/articleView?id=flow_ref_operators_assignment.htm)” in Salesforce Help.

These values are valid.

## FlowAttribute Type

Defines an attribute that's shared across multiple Flow metadata subtypes.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Version

Introduced in API version 65.0.

### Fields

#### type

- **Type:** FlowAttributeType (enumeration of type string)
- **Required:** Yes
- **Description:** Specifies the type of the flow attribute value. Valid values are:

- LlmDescription
- LlmPrompt

#### value

- **Type:** string
- **Required:** No
- **Description:** The value of the flow attribute.

## FlowBaseElement Type

Base class for all flow elements that require contextual information in metadata values. This class is an abstract class.

### Version

Introduced in API version 32.0.

### Fields

#### processMetadataValues

- **Type:** [FlowMetadataValue[]](#flowmetadatavalue-type)
- **Required:** No
- **Description:** Contextual information for the element.

## FlowCapability Type

Defines the data structure of a capability. When the capability is invoked, it triggers the flow to run and data is passed between the flow and capability. This metadata type is available in API version 60.0 and later.

### Parent Type

This type extends [FlowElement](#flowelement-type) and inherits its fields.

### Fields

#### capabilityName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The specified capability that the flow integrates with. The valid format is `Name`://`Name`, for example, PromptBuilder://SalesEmail

#### inputs

- **Type:** [FlowCapabilityInput[]](#flowcapabilityinput-type)
- **Required:** No
- **Description:** An array of capability inputs. The flow sets the input values and passes the data to the capability.

## FlowCapabilityInput Type

Defines the data structure of a capability input. This metadata type is available in API version 60.0 and later.

### Parent Type

This type extends [FlowElement](#flowelement-type) and inherits its fields.

### Fields

#### capabilityInputName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The input name is the same for the capability and the flow.

#### dataType

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** The data type of the capability input. Valid types are:
- **Possible values:**
  - **Boolean** — This value is available in API version 61.0 and later.
  - **Currency** — This value is available in API version 61.0 and later.
  - **Date** — This value is available in API version 61.0 and later.
  - **Number** — This value is available in API version 61.0 and later.
  - **sObject** — This value corresponds to a record variable. This value is available in API version 60.0 and later.
  - **String** — This value is available in API version 61.0 and later.

#### isCollection

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the input is a collection of values. The default value is `false`.

## FlowChoice Type

A choice resource is a standalone choice option that you can reference or reuse throughout the flow. See [Salesforce Help: Flow Resource: Choice](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_choice.htm).

### Parent Type

This type extends [FlowElement](#flowelement-type) and inherits its fields.

### Fields

#### choiceIcon

- **Type:** [FlowIcon](#flowicon-type)
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** The icon to display for the choice in the screen.

#### choiceText

- **Type:** string
- **Required:** Yes
- **Description:** Required. Choice label to display in the screen.

#### dataType

- **Type:** FlowDataType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Valid types are:
- **Possible values:**
  - **Currency**
  - **Date**
  - **Number**
  - **String**
  - **Boolean**
  - **Time**

#### userInput

- **Type:** [FlowChoiceUserInput](#flowchoiceuserinput-type)
- **Required:** No
- **Description:** Enables the choice to allow user input when the choice is selected. Not supported for choices in multi-select fields.

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** Actual value that’s used during flow execution, for example, in assignments, calls to Apex plug-ins, and record elements. If null, this choice always has the value of null.

## FlowChoiceUserInput Type

Allows the choice to include a user input field that appears when the user selects a choice. User input isn’t supported for choices in multi-select fields.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### isRequired

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users are required to enter something into the field when they select the choice.

#### promptText

- **Type:** string
- **Required:** No
- **Description:** Text that’s displayed to prompt the user for input at runtime. Supports merge fields.

#### validationRule

- **Type:** [FlowInputValidationRule](#flowinputvalidationrule-type)
- **Required:** No
- **Description:** A rule used at runtime to validate the user input.

## FlowCollectionFilterCondition Type

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### leftValueReference

- **Type:** string
- **Required:** No

#### objectFieldName

- **Type:** string
- **Required:** No

#### objectReferencePath

- **Type:** string
- **Required:** No

#### operator

- **Type:** FlowComparisonOperator (enumeration of type string)
- **Required:** No

#### rightValue

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No

## FlowCollectionFilterCriteria Type

### Parent Type

This type extends [FlowElement](#flowelement-type) and inherits its fields.

### Fields

#### complexConditionLogic

- **Type:** string
- **Required:** No

#### dataType

- **Type:** FlowDataType (enumeration of type string)
- **Required:** No

#### filterCondition

- **Type:** string
- **Required:** Yes

#### filterOptions

- **Type:** [FlowCollectionFilterCondition[]](#flowcollectionfiltercondition-type)
- **Required:** No

#### formatType

- **Type:** string
- **Required:** No

#### isGroupedConditions

- **Type:** boolean
- **Required:** No

#### objectReferencePath

- **Type:** string
- **Required:** No

#### sortOptions

- **Type:** [FlowCollectionFilterSortOption[]](#flowcollectionfiltersortoption-type)
- **Required:** No

#### subType

- **Type:** string
- **Required:** No

## FlowCollectionFilterSortOption Type

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### nullsFirst

- **Type:** boolean
- **Required:** No

#### objectReferencePath

- **Type:** string
- **Required:** No

#### sortField

- **Type:** string
- **Required:** No

#### sortOrder

- **Type:** [SortOrder (enumeration of type string)](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-report.md#sortorder-type)
- **Required:** No
- **Description:** The display order of this component relative to sibling components. Lower values appear first.

## FlowCollectionMapItem Type

Defines the rule to assign a value to the field reference. This metadata type is available in API version 51.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### assignToFieldReference

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the reference to the field to which the specified operator is applied.

#### operator

- **Type:** [FlowAssignmentOperator (enumeration of type string)](#flowassignmentoperator-type)
- **Required:** Yes
- **Description:** Required. Applies to the variable reference in the `assignToFieldReference` field.

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** Yes
- **Description:** Required. Defines the value that the operator applies to the variable reference in the `assignToFieldReference` field.

## FlowCollectionProcessor Type

Defines a node that processes the contents of a collection, depending on the `collectionProcessorType`.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

### Version

Introduced in API version 50.0.

### Fields

#### assignNextValueToReference

- **Type:** string
- **Required:** No
- **Description:** The name of the variable that’s assigned to the next value of the collection.

#### collectionProcessorType

- **Type:** FlowCollectionProcessorType (enumeration of type string)
- **Required:** Yes
- **Description:** The type of the collection processor.
- **Possible values:**
  - **SortCollectionProcessor** — This value is available in API version 50.0 and later.
  - **RecommendationMapCollectionProcessor** — This value is available in API version 53.0 and later.
  - **FilterCollectionProcessor** — This value is available in API version 53.0 and later.

#### collectionReference

- **Type:** string
- **Required:** Yes
- **Description:** The collection being sorted, filtered, or assigned to recommendations.

#### conditionLogic

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Defines how the filtering conditions are evaluated.
- **Possible values:**
  - **And**
  - **Or**
  - **Custom logic, such as (1 AND (2 OR 3))**
  - **Formula**

#### conditions

- **Type:** [FlowCondition[]](#flowcondition-type)
- **Required:** No
- **Description:** An array of conditions for the input collection.

#### connector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute after processing the collection.

#### formula

- **Type:** string
- **Required:** No
- **Description:** The formula expression that filters the input collection. If the formula evaluates to `true`, the record is added to the output collection.

#### limit

- **Type:** int
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** The maximum number of records to include in the generated collection. There’s no default value. All items of the collection are kept if it’s greater than the size of the collection.

If sortField and sortOrder are also specified, the records are sorted before the limit takes effect.

This field is nillable in API version 51.0 and later.

#### mapItems

- **Type:** [FlowCollectionMapItem[]](#flowcollectionmapitem-type)
- **Required:** No
- **Description:** The rules to map each field of the collection variable.

#### outputSObjectType

- **Type:** string
- **Required:** No
- **Description:** The sObject type of the output collection.

#### sortOptions

- **Type:** [FlowCollectionSortOption[]](#flowcollectionsortoption-type)
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** An array of options to sort the items in the collection.

## FlowCollectionSortOption Type

Sets the sorting field, sort order, and placement of empty or null values in the sorted collection. This metadata type is available in API version 51.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### doesPutEmptyStringAndNullFirst

- **Type:** boolean
- **Required:** Yes
- **Description:** Place empty or null values first in the sorted list by setting this value to `true`. The default value is `false`.

#### sortField

- **Type:** string
- **Required:** No
- **Description:** Determines the sorting of records that meet the filter criteria. Required for record collections and collections of Apex-defined variables.

If the collection is a primitive data type, such as a list of string or integer values, `sortField` isn’t supported.

#### sortOrder

- **Type:** [SortOrder (enumeration of type string)](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-report.md#sortorder-type)
- **Required:** Yes
- **Description:** The order that the collection is sorted in.
- **Possible values:**
  - **Asc** — Ascending
  - **Desc** — Descending

## FlowCondition Type

Defines a condition for a rule.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### aggregationField

- **Type:** string
- **Required:** No

#### aggregationOperator

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Operation to apply to the variable reference in the `assignToReference` field. The valid value is:
- **Possible values:**
  - **Count**

#### conditionLogic

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Specifies logic for the conditions. Value can be:
- **Possible values:**
  - **and** — Evaluates to `true` only if all its conditions evaluate to true
  - **or** — Evaluates to `true` if any of its conditions evaluate to true

#### conditions

- **Type:** [FlowCondition[]](#flowcondition-type)
- **Required:** No
- **Description:** An array of conditions that must be `true` for the flow to execute the rule.

#### conditionType

- **Type:** string
- **Required:** No
- **Description:** The type of condition that a requirement in an automation is used for. Valid values are:

- Container
- EntryCondition
- ExitCondition

#### leftValueReference

- **Type:** string
- **Required:** No
- **Description:** Required. Unique name of the element that serves as the left side of the condition expression.

#### operator

- **Type:** FlowComparisonOperator (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Comparison operators in conditions for flow elements and resources. The date comparison operators, such as `IsAfter`, `IsBefore`, and `IsOn`, apply to `Date` fields only, not `DateTime` fields. See [Flow Operators](https://help.salesforce.com/s/articleView?id=platform.flow_ref_operators.htm).
- **Possible values:**
  - **Contains**
  - **EndsWith**
  - **EqualTo**
  - **GreaterThan**
  - **GreaterThanLastNumberOfDays** — Returns `true` if the date value is more than N days before today. If N is a decimal, only the integer portion is used. This value is available in API version 67.0 and later.
  - **GreaterThanOrEqualTo**
  - **HasError** — This value is available in API version 64.0 and later.
  - **HasNoValue** — Returns `true` if the date value has no value. This value is available in API version 67.0 and later.
  - **HasValue** — Returns `true` if the date value has a value. This value is available in API version 67.0 and later.
  - **In** — This value is available in API version 56.0 and later.
  - **IsAfter** — Returns `true` if the date value is after the specified date. This value is available in API version 67.0 and later.
  - **IsAnniversaryOfToday** — Returns `true` if the month and day of the date value match today's month and day. This value is available in API version 67.0 and later.
  - **IsBefore** — Returns `true` if the date value is before the specified date. This value is available in API version 67.0 and later.
  - **IsBlank** — A text value with zero characters or with only whitespace. Use to determine whether a text field or variable is blank. For other data type values, use to determine whether a field or variable is null. This value is available in API version 61.0 and later.
  - **IsChanged—** — This value is available in API version 52.0 and later.
  - **IsEmpty** — An empty collection. This value is available in API version 61.0 and later.
  - **IsLastMonth** — Returns `true` if the date value falls within the previous calendar month. This value is available in API version 67.0 and later.
  - **IsNextMonth** — Returns `true` if the date value falls within the next calendar month. This value is available in API version 67.0 and later.
  - **IsNotAnniversaryOfToday** — Returns `true` if the month and day of the date value don't match today's month and day. This value is available in API version 67.0 and later.
  - **IsNull** — A value that is either not set or references no value. Use to determine whether a field or variable value is set to no value.
  - **IsOn** — Returns `true` if the date value is the same as the specified date. This value is available in API version 67.0 and later.
  - **IsThisMonth** — Returns `true` if the date value falls within the current calendar month. This value is available in API version 67.0 and later.
  - **IsToday** — Returns `true` if the date value is today's date. This value is available in API version 67.0 and later.
  - **IsTomorrow** — Returns `true` if the date value is tomorrow's date. This value is available in API version 67.0 and later.
  - **IsYesterday** — Returns `true` if the date value is yesterday's date. This value is available in API version 67.0 and later.
  - **LastNumberOfDays** — Returns `true` if the date value falls within the last N days, including today. If N is a decimal, only the integer portion is used. This value is available in API version 67.0 and later.
  - **LastNumberOfMonths** — Returns `true` if the date value falls within the last N calendar months, excluding the current month. If N is a decimal, only the integer portion is used. This value is available in API version 67.0 and later.
  - **LastNumberOfYears** — Returns `true` if the date value falls within the last N calendar years, excluding the current year. If N is a decimal, only the integer portion is used. This value is available in API version 67.0 and later.
  - **LastYear** — Returns `true` if the date value falls within the previous calendar year. This value is available in API version 67.0 and later.
  - **LessThan**
  - **LessThanOrEqualTo**
  - **NextNumberOfDays** — Returns `true` if the date value falls within the next N days, including today. If N is a decimal, only the integer portion is used. This value is available in API version 67.0 and later.
  - **NextNumberOfMonths** — Returns `true` if the date value falls within the next N calendar months, excluding the current month. If N is a decimal, only the integer portion is used. This value is available in API version 67.0 and later.
  - **NextYear** — Returns `true` if the date value falls within the next calendar year. This value is available in API version 67.0 and later.
  - **None** — Save a flow with an incomplete condition, so you can finish building the flow later. This value is available in API version 58.0 and later.
  - **NotEqualTo**
  - **NotIn** — This value is available in API version 56.0 and later.
  - **StartsWith**
  - **ThisYear** — Returns `true` if the date value falls within the current calendar year. This value is available in API version 67.0 and later.
  - **WasSelected** — Requires a choice on the left side.
  - **WasSet** — This value is available in API version 30.0 and later.
  - **WasVisited** — Requires a node on the left side.

#### rightValue

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** Unique name of an element or the actual value, such as text or a number, for the right side of the condition expression.

## FlowConnector Type

Connectors determine the order in which the nodes of the flow are executed. A connector defines and links to the subsequent node.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### isGoTo

- **Type:** boolean
- **Required:** No
- **Description:** Make the connector a Go To Connector by setting this value to `true`. The default value is `false`. This value is available in API version 53.0 and later. See [Flow Connectors](https://help.salesforce.com/s/articleView?id=platform.flow_ref_connectors.htm&type=5).

#### targetReference

- **Type:** string
- **Required:** Yes
- **Description:** Required. Which node to execute after completing the current node.

## FlowConstant Type

A constant resource defines a fixed value that can be used throughout your flow.

### Parent Type

This type extends [FlowElement](#flowelement-type) and inherits its fields.

### Fields

#### dataType

- **Type:** FlowDataType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Valid types are:
- **Possible values:**
  - **Currency**
  - **Date**
  - **Number**
  - **String**
  - **Boolean**
  - **Time**

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** Default value of the constant. This field can’t have merge fields, nor can it reference another resource besides `$GlobalConstant.EmptyString`.

## FlowCustomError Type

Defines a custom error element to roll back a change that triggered a flow and inform the user exactly what caused the error.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

### Fields

#### connector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Required. Which node to execute after completing the current node.

#### customErrorMessages

- **Type:** [FlowCustomErrorMessage[]](#flowcustomerrormessage-type)
- **Required:** No
- **Description:** An array of custom error messages.

#### description

- **Type:** string
- **Required:** No
- **Description:** Describes the error message.

## FlowCustomErrorMessage Type

Defines a custom error message for a custom error element.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### errorMessage

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the custom error message.

#### fieldSelection

- **Type:** string
- **Required:** No
- **Description:** References the erroneous field that’s associated with the custom error message.

#### isFieldError

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. When this field is set to `true`, indicates that the custom error message displays inline on a field. When it is set to `false`, it displays in a window on a record page. The default value is `false`.

## FlowCustomProperty Type

Defines the name and value of a custom property in a flow. This metadata type is available in API version 63.0 and later.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Unique name for the custom property associated with the flow.

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** Defines the value of the custom property associated with the flow. When the FlowCustomProperty’s name is set to` ScreenProgressIndicator`,
- **Possible values:**
  - **“Location":"Top","Type":"Simple”**
  - **"Location":"Footer","Type":"Simple"**
  - **"Location":"Top","Type":"Path”**

## FlowDataLookup Type

Defines a data lookup in the flow's Start element. This metadata type is available in API version 68.0 and later.

### Parent Type

This type extends [FlowElement](#flowelement-type) and inherits its fields.

### Fields

#### lookupField

- **Type:** string
- **Required:** No
- **Description:** Required. The field on the object specified by `sourceApiName` to use for the lookup join.

#### lookupReference

- **Type:** string
- **Required:** No
- **Description:** Required. A reference expression for the lookup relationship from the primary record.

#### sourceApiName

- **Type:** string
- **Required:** No
- **Description:** Required. The API name of the object on which the data lookup is defined.

#### sourceType

- **Type:** string
- **Required:** No
- **Description:** Required. The type of the object specified by `sourceApiName`. Valid value is `DataModelObject`.

## FlowDataTypeMapping Type

This data type mapping defines the specific sObject data type for input and out values that have the generic sObject data type. This metadata type is available in API version 48.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### apexClass

- **Type:** string
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** The name of the Apex class.

#### schemaUri

- **Type:** string
- **Required:** No

#### typeName

- **Type:** string
- **Required:** No
- **Description:** Required. API name of the input or output variable. The `T__` prefix is required for input variables. The `U__` prefix is required for output variables. For example, `T__inputCollection` represents the API name of the input variable `inputCollection`.

#### typeValue

- **Type:** string
- **Required:** No
- **Description:** API name of the specific sObject data type that this value maps to. For example, `Account`.

#### valueMappingKey

- **Type:** string
- **Required:** No

#### valueMappingTarget

- **Type:** string
- **Required:** No

#### valueMappingTransformType

- **Type:** [FlowValueMappingType (enumeration of type string)](#flowvaluemappingtype-type)
- **Required:** No

## FlowDecision Type

A node that evaluates a set of rules and routes the flow execution based on the first rule that evaluates to true.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

### Fields

#### attributes

- **Type:** [FlowAttribute[]](#flowattribute-type)
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** An array of attributes for the decision.

#### defaultConnector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute if none of the rules evaluate to true.

#### defaultConnectorLabel

- **Type:** string
- **Required:** No
- **Description:** Label for the default connector.

#### rules

- **Type:** [FlowRule[]](#flowrule-type)
- **Required:** No
- **Description:** An array of rules for the decision. The rules are evaluated in the order that they’re listed, and the connector of the first true rule is used. If no rules are true, then the default connector is used. In Flow Builder, rules are referred to as decision outcomes.

## FlowDynamicChoiceSet Type

Retrieves data or metadata from an object and dynamically generates a set of choices at run time. Depending on the fields that are set, this element represents a record choice or a picklist choice.

- A record choice dynamically generates choices based on records that meet specified filter criteria. If a dynamic choice doesn’t have the `picklistField` and `picklistObject` parameters set, it’s a record choice and it can’t have a data type of `Picklist` or `Multipicklist`.
- A picklist choice dynamically generates choices based on the available values for a picklist or multi-select picklist field. If a dynamic choice has the `picklistField` and `picklistObject` parameters set, it’s a picklist choice and it must have a data type of `Picklist` or `Multipicklist`.

### Parent Type

This type extends [FlowElement](#flowelement-type) and inherits its fields.

### Fields

#### collectionReference

- **Type:** string
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** The collection that’s used to generate choices.

#### dataType

- **Type:** FlowDataType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Valid types are:

`Picklist` and `Multipicklist` are available in API version 35.0 and later. `Record` is available in API version 54.0 and later.
- **Possible values:**
  - **Boolean**
  - **Currency**
  - **Date**
  - **Multipicklist** — Picklist choices only
  - **Number**
  - **Picklist** — Picklist choices only
  - **Record**
  - **String**
  - **Time**

#### displayField

- **Type:** string
- **Required:** Yes
- **Description:** Required for record choices. Specifies the object field. The values of the object field are displayed to the user as choice labels for selecting a record.

For example, for an account, if you want the dynamically generated choices to be displayed as the account names from the records that are retrieved from the database, specify `Name` in `displayField`.

Not supported for picklist choices. Picklist choices always display the labels for the retrieved picklist values.

#### filterLogic

- **Type:** string
- **Required:** No

#### filters

- **Type:** [FlowRecordFilter[]](#flowrecordfilter-type)
- **Required:** No
- **Description:** An array of filters to apply to the records retrieved from the database. For example, filter accounts to include only the accounts that were created in the past three months.

Not supported for picklist choices.

#### limit

- **Type:** int
- **Required:** No
- **Introduced:** API version 25.0
- **Description:** Maximum number of choices to include in the generated set of choices. Maximum and default: 200.

If `sortField` and `sortOrder` are also specified, the records are sorted before the `limit` takes effect.

This field is nillable in API version 45.0 and later.

#### object

- **Type:** string
- **Required:** Yes
- **Description:** Required for record choices. The object whose fields you want to retrieve from the database and use to generate the set of choices. For example, use “Account” to dynamically generate choices from the information in account records in the database.

Not supported for picklist choices.

#### outputAssignments

- **Type:** [FlowOutputFieldAssignment[]](#flowoutputfieldassignment-type)
- **Required:** No
- **Description:** An array that assigns fields from the user-selected record to variables that can be used elsewhere in the flow. For example, when the user selects an account name from the dynamically generated list of choice options, outputAssignments can assign the ID and AnnualRevenue from the user-selected account to variables that you specify.

Not supported for picklist choices.

#### picklistField

- **Type:** string
- **Required:** No
- **Introduced:** API version 35.0
- **Description:** Required for picklist choices. The field whose available values you want to retrieve from the database and use to generate the picklist choice. For example, use “Industry” to dynamically generate one choice for each available value on the Industry picklist field.

Not supported for record choices.

#### picklistObject

- **Type:** string
- **Required:** No
- **Introduced:** API version 35.0
- **Description:** Required for picklist choices. The object whose field metadata you want to retrieve from the database and use to generate the picklist choice. For example, use “Account” to dynamically generate choices from a picklist field on the Account object.

Not supported for record choices.

#### sortField

- **Type:** string
- **Required:** No
- **Introduced:** API version 25.0
- **Description:** Field that’s used for sorting records that meet the filter criteria. If this field isn’t specified, the returned records aren’t sorted.

You can only sort records by fields that have the `Sort` API field property, as specified in [SOAP API](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/).

Not supported for picklist choices.

#### sortOrder

- **Type:** [SortOrder (enumeration of type string)](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-report.md#sortorder-type)
- **Required:** No
- **Introduced:** API version 25.0
- **Description:** Order in which to sort the records. If this field isn’t specified, then the results aren’t sorted.

Not supported for picklist choices.
- **Possible values:**
  - **Asc** — Ascending
  - **Desc** — Descending

#### valueField

- **Type:** string
- **Required:** No
- **Description:** Stored value for the choice, which can differ from what is displayed to the user as the choice options (`displayField`). For example, the `displayField` could be the account “Name” while the valueField is the account “Id.”

Not supported for picklist choices. Picklist choices always store the API value for the retrieved picklist values.

## FlowElement Type

Base class for all flow elements. This class is an abstract class.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** Description of the flow element.

#### name

- **Type:** string
- **Required:** No
- **Description:** Unique name of the flow element.

## FlowElementReferenceOrValue Type

Defines a reference to an existing element or a particular value that you specify. Make sure that you specify only *one* of the fields.

### Fields

#### apexValue

- **Type:** string
- **Required:** No
- **Description:** Use this field to specify a JSON response value of an Apex-defined record. Use this field only for `FlowScreenFieldInputParameter` and `FlowActionCallInputParameter`. If you want to specify a different data type or element reference, don’t use this field.

#### booleanValue

- **Type:** boolean
- **Required:** No
- **Description:** Use this field to specify a boolean value. If you want to specify a different data type or element reference, don’t use this field.

#### collectionElements

- **Type:** [FlowElementReferenceOrValue[]](#flowelementreferenceorvalue-type)
- **Required:** No

#### complexValue

- **Type:** string (enumeration of type string)
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** When `complexValueType` is specified, use this field to specify flow resources and fields in the data structure. Use these fields to describe the data structure:
- **Possible values:**
  - **fieldReference** — The list of field API names.
  - **objectType** — The object type, sObject or Apex.
  - **type** — The API name of the sObject or Apex class.
  - **elementReference** — The API name of the flow resource that contains the list of fields specified in `fieldReference`.

#### complexValueType

- **Type:** FlowComplexValueType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Use this field to specify the type of data structure to reference. Use `complexValue` to specify the data structure.
- **Possible values:**
  - **ComplexObjectFieldDetails** — Use when referencing a field and need the label and type in addition to the API name.
  - **JoinDefinition** — When `InnerJoin` is specified in `transformType`, indicates flow resources for source and target collections, join keys, selected fields to join. and field mappings in a join transformation. `JoinDefinition` isn't a valid value for [FlowInlineTransform](#flowinlinetransform-type).
  - **FieldReference** — Use this field to define the flow resource and its fields referenced in the flow.

#### dateTimeValue

- **Type:** dateTime
- **Required:** No
- **Introduced:** API version 30.0
- **Description:** Use this field to specify a dateTime value. If you want to specify a different data type or element reference, don’t use this field.

#### dateValue

- **Type:** date
- **Required:** No
- **Description:** Use this field to specify a date value. If you want to specify a different data type or element reference, don’t use this field.

#### elementReference

- **Type:** string
- **Required:** No
- **Description:** Use this field to specify the name of an existing flow resource. If you want to specify a value instead of an element reference, don’t use this field.

#### formulaDataType

- **Type:** FlowDataType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Use this field to specify the formula result’s data type of the transformed data. Corresponds to the target data field in Flow Builder. This field requires the `formulaExpression` field. See [FlowTransform](#flowtransform-type)
- **Possible values:**
  - **Apex**
  - **Boolean**
  - **Currency**
  - **Date**
  - **DateTime**
  - **Number**
  - **String**
  - **sObject** — This value corresponds to a record variable.
  - **Time**

#### formulaExpression

- **Type:** string
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Use this field to specify the formula expression that transforms the data in the flow. In Flow Builder, it corresponds to the target data field in the Transform element. This field requires the `formulaDataType` field. See [FlowTransform](#flowtransform-type).

#### inputConfiguratorMode

- **Type:** FlowInputConfiguratorMode (enumeration of type string)
- **Required:** No

#### isReverseValueMapping

- **Type:** boolean
- **Required:** No

#### numberValue

- **Type:** double
- **Required:** No
- **Description:** Use this field to specify a double value. If you want to specify a different data type or element reference, don’t use this field.

#### setupReference

- **Type:** string
- **Required:** No
- **Description:** Use this field to specify the name of an existing setup reference. Required for Omni-Channel elements. If you want to specify a value instead of a setup reference, don’t use this field. Required when `setupReferenceType` is specified.

#### setupReferenceType

- **Type:** string
- **Required:** No
- **Description:** Use this field to specify the type of setup reference. Required when setupReference is specified.

#### sobjectValue

- **Type:** string
- **Required:** No
- **Description:** Use this field to specify a JSON response value of an sObject record. Use this field only for `FlowScreenFieldInputParameter` and `FlowActionCallInputParameter`. If you want to specify a different data type or element reference, don’t use this field.

#### stringValue

- **Type:** string
- **Required:** No
- **Description:** Use this field to specify a string value. If you want to specify a different data type or element reference, don’t use this field.

When the [FlowMetadataValue](#flowmetadatavalue-type)'s `name` field is set to `SendNoApproverEmails`, valid values are `true` or `false` and are case-insensitive.

When the [FlowMetadataValue](#flowmetadatavalue-type)'s `name` field is set to `BuilderType` or `OriginalBuilderType`, the valid value is `LightningFlowBuilder`. The value is reserved for internal use.

#### timeValue

- **Type:** xsd:time
- **Required:** No

#### transform

- **Type:** [FlowInlineTransform](#flowinlinetransform-type)
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Use this field to specify a value for an inline data transformation.

#### transformValueReference

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

#### valueMapName

- **Type:** string
- **Required:** No

## FlowEnd Type

Marks where a path in a flow ends. Corresponds to the End element in Flow Builder. Available only in flows that use the Auto-Layout canvas.

This metadata type is available in API version 68.0 and later.

If a flow has 1 or more End elements, every path in the flow must end with an End element.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

## FlowExitEventInputParameter Type

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### name

- **Type:** string
- **Required:** No

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No

## FlowExitEventOutputParameter Type

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### assignToReference

- **Type:** string
- **Required:** Yes

#### name

- **Type:** string
- **Required:** Yes

## FlowExitRule Type

Defines the conditions and logic that enables an exit rule to evaluate to true. This metadata type is available in API version 62.0 and later.

### Parent Type

This type extends [FlowElement](#flowelement-type) and inherits its fields.

### Fields

#### automationEventName

- **Type:** string
- **Required:** No

#### automationEventType

- **Type:** [InvocableActionType (enumeration of type string)](#invocableactiontype-type)
- **Required:** No

#### conditions

- **Type:** [FlowCondition[]](#flowcondition-type)
- **Required:** No
- **Description:** An array of conditions for the exit rule.

#### inputParameters

- **Type:** [FlowExitEventInputParameter[]](#flowexiteventinputparameter-type)
- **Required:** No

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label for the exit rule.

#### logicalOperator

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Required. Logical operator in conditions for the exit rule.
- **Possible values:**
  - **and** — Evaluates to `true` only if all its conditions evaluate to true
  - **or** — Evaluates to `true` if any of its conditions evaluate to true

#### outputParameters

- **Type:** [FlowExitEventOutputParameter[]](#flowexiteventoutputparameter-type)
- **Required:** No

#### ruleOrder

- **Type:** int
- **Required:** Yes
- **Description:** Indicates how the exit rule is ordered against other exit rules. The `ruleOrder` value must be unique within the flow.

## FlowExpEngmtSignal Type

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### engagementSignal

- **Type:** string
- **Required:** Yes

## FlowExperiment Type

A node that routes the flow execution based on a specified experiment distribution percentage. This metadata type is available in API version 61.0 and later.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

### Fields

#### duration

- **Type:** int
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** The amount of time that the experiment runs.

#### durationUnit

- **Type:** FlowScheduledPathOffsetUnit (enumeration of type string)
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** The unit of measurement for experiment duration. Valid values are:

- Minutes
- Hours
- Days
- Weeks
- Months

#### engagementSignals

- **Type:** [FlowExpEngmtSignal[]](#flowexpengmtsignal-type)
- **Required:** No

#### fallbackMode

- **Type:** FlowExperimentFallbackMode (enumeration of type string)
- **Required:** No

#### paths

- **Type:** [FlowExperimentPath[]](#flowexperimentpath-type)
- **Required:** No
- **Description:** An array of flow experiment paths.

#### personalizationEndDate

- **Type:** date
- **Required:** No

#### primaryMetric

- **Type:** string
- **Required:** No

#### testGroupPercentage

- **Type:** int
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Specifies the distribution percentage of the test group. A valid number in the range 0-99.

#### type

- **Type:** FlowExperimentType
- **Required:** Yes
- **Description:** Required. The type of experiment. Valid value is:

- Random

## FlowExperimentPath Type

Defines an experiment path. This metadata type is available in API version 61.0 and later.

### Parent Type

This type extends [FlowElement](#flowelement-type) and inherits its fields.

### Fields

#### connector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute after this experiment path.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label for the path.

#### percentage

- **Type:** int
- **Required:** Yes
- **Description:** Required. The distribution percentage for this path.

## FlowFormula Type

Calculates a value using functions and elements in the flow.

### Parent Type

This type extends [FlowElement](#flowelement-type) and inherits its fields.

### Fields

#### dataType

- **Type:** FlowDataType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 31.0
- **Description:** The data type for the formula.

`dataType` defaults to `Number` if it isn’t defined in a formula.
- **Possible values:**
  - **Boolean**
  - **Currency**
  - **Date**
  - **DateTime**
  - **Number**
  - **String**
  - **Time**

#### expression

- **Type:** string
- **Required:** Yes
- **Description:** Required. Salesforce formula expression. The return value must match the data type. For API version 30.0 and earlier, the return value must be numeric.

#### scale

- **Type:** int
- **Required:** No
- **Description:** Scale of the return value, specifically, the number of digits to the right of the decimal point. Available only when the data type is Number or Currency. Corresponds to the Decimal Places field in Flow Builder.

## FlowIcon Type

Allows a resource to include an icon. This metadata type is available in API version 64.0 and later.

### Fields

#### iconName

- **Type:** string
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** The name of the selected Salesforce Lightning Design System icon.

## FlowInlineTransform Type

Specifies how to transform source data to target data in an Action element within a flow. This metadata type is available in API version 62.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### apexClass

- **Type:** string
- **Required:** No
- **Description:** The Apex class of the target data after transformation if its data type is `Apex`.

#### dataType

- **Type:** FlowDataType (enumeration of type string)
- **Required:** No
- **Description:** Required. Specifies the data type of the transformed data. In Flow Builder, it corresponds to the target data. Valid types are:
- **Possible values:**
  - **Apex**
  - **Boolean**
  - **Currency**
  - **Date**
  - **DateTime**
  - **Multipicklist**
  - **Number**
  - **Picklist**
  - **sObject** — This value corresponds to a record variable.
  - **String**
  - **Time**

#### isCollection

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the variable is a collection of values. The default value is `false`.

#### objectType

- **Type:** string
- **Required:** No

#### schemaUri

- **Type:** string
- **Required:** No

#### transformValues

- **Type:** [FlowTransformValue[]](#flowtransformvalue-type)
- **Required:** No
- **Description:** An array of values for data transformation.

## FlowInputFieldAssignment Type

Assigns the value for a record field based on a resource or static value.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### field

- **Type:** string
- **Required:** No
- **Description:** Required. The name of the field to assign a value to when a record is created or updated.

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** The value to assign to the field.

## FlowInputValidationRule Type

Validation rules verify that the data entered by the user meets the specified requirements. If the validation rule evaluates to false, then the specified error message is displayed.

### Fields

#### errorMessage

- **Type:** string
- **Required:** Yes
- **Description:** Required. The error message to display when `formulaExpression` is `false`.

#### formulaExpression

- **Type:** string
- **Required:** Yes
- **Description:** Required. A formula that’s used to validate the user input.

## FlowLoop Type

A construct for iterating through a collection.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

### Version

Introduced in API version 30.0.

### Fields

#### assignNextValueToReference

- **Type:** string
- **Required:** No
- **Description:** The variable that’s assigned to the current value in the collection before navigating to the target of `nextValueConnector`.

#### collectionReference

- **Type:** string
- **Required:** No
- **Description:** The collection being looped through.

#### iterationOrder

- **Type:** IterationOrder (enumeration of type string)
- **Required:** No
- **Description:** Valid values are: Asc —Iterate through the collection in the order the values are listed (first to last). Desc —Iterate through the collection in the reverse order the values are listed (last to first).
- **Possible values:**
  - **Asc** — Iterate through the collection in the order the values are listed (first to last).
  - **Desc** — Iterate through the collection in the reverse order the values are listed (last to first).

#### nextValueConnector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** A reference to the next element in the collection.

#### noMoreValuesConnector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** The element to navigate to when all entries in the collection have been iterated through.

## FlowMetadataValue Type

Defines contextual information that can be passed between elements in a flow. Flow metadata values can be used in an application that produces or consumes flows.

### Version

Introduced in API version 31.0.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name for the metadata value. This name doesn’t need to be unique across all elements.

To specify that a flow approval process send no email notifications to approvers, use SendNoApproverEmails .

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** Reference or value for the metadata value.

## FlowNode Type

A node is a type of element that’s visible in the flow diagram.

### Parent Type

This type extends [FlowElement](#flowelement-type) and inherits its fields.

### Fields

#### elementSubtype

- **Type:** FlowElementSubtype (enumeration of type string)
- **Required:** No
- **Description:** Reserved for internal use.
- **Possible values:**
  - **SortCollectionProcessor**
  - **RecommendationMapCollectionProcessor**
  - **FilterCollectionProcessor**
  - **WaitDate**
  - **WaitUntilEvent**
  - **WaitAttribute**
  - **WaitDuration**
  - **InteractiveStep**
  - **BackgroundStep**
  - **MuleSoftStep**
  - **ManagedContentRoleInteractiveStep**
  - **ManagedContentVariantSetLockBackgroundStep**
  - **ManagedContentVariantSetReadyBackgroundStep**
  - **ManagedContentVariantAutoPublishBackgroundStep**
  - **ManagedContentVariantAutoUnpublishBackgroundStep**
  - **AddPromptInstructions**
  - **ApprovalStep**
  - **AgxBackgroundStep**
  - **AgxInteractiveStep**
  - **SendToFlow**
  - **SplitPathByDate**
  - **SplitPathByField**

#### group

- **Type:** string
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Name of the group that the node belongs to.

#### label

- **Type:** string
- **Required:** No
- **Description:** Name of the node. This non-unique label is different from the unique name of the node, which is inherited from [FlowElement](#flowelement-type).

#### locationX

- **Type:** int
- **Required:** Yes
- **Description:** Required. Horizontal location of the node, in pixels from the left. In API version 64.0 and later, if a flow is saved in auto-layout, this field is set to 0.

#### locationY

- **Type:** int
- **Required:** Yes
- **Description:** Required. Vertical location of the node, in pixels from the top. In API version 64.0 and later, if a flow is saved in auto-layout, this field is set to 0.

## FlowNodeGroup Type

A group of flow nodes for organizational purposes. This metadata type is available in API version 68.0 and later.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

### Fields

#### faultConnector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Reserved for future use.

#### groupType

- **Type:** FlowNodeGroupType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Type of group.
- **Possible values:**
  - **generic**

#### sourceBranchApiName

- **Type:** string
- **Required:** No
- **Description:** Connector branch that the group is on. Valid values depend on the `sourceReference` value:

- Start (immediate path): `immediate`
- Start (scheduled path): The API name of the path.
- Standard element: `regular`
- Decision (outcome): The API name of the outcome.
- Decision (default path): `default`
- Loop (for each item): `forEach`
- Loop (after last item): `noMoreValues`
- Fault path: `fault`

#### sourceReference

- **Type:** string
- **Required:** No
- **Description:** Name of the node immediately preceding the group. If the preceding node is the Start element, use `__Start`.

## FlowObjectTrigger Type

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### conditions

- **Type:** [FlowCondition[]](#flowcondition-type)
- **Required:** No

#### filterLogic

- **Type:** string
- **Required:** No

#### label

- **Type:** string
- **Required:** No
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

#### object

- **Type:** string
- **Required:** No

## FlowOrchestratedStage Type

A stage node that contains steps in an orchestration. This metadata type is available in API version 53.0 and later.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

### Fields

#### connector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute after this stage.

#### exitActionInputParameters

- **Type:** [FlowStageStepExitActionInputParameter[]](#flowstagestepexitactioninputparameter-type)
- **Required:** No
- **Description:** An array of input parameters from the stage to the evaluation flow. These parameters specify an exit condition for the stage.

#### exitActionName

- **Type:** string
- **Required:** No
- **Description:** The name of the evaluation flow used as an exit condition for the stage.

#### exitActionOutputParameters

- **Type:** [FlowStageStepExitActionOutputParameter[]](#flowstagestepexitactionoutputparameter-type)
- **Required:** No
- **Description:** An array of output parameters from the evaluation flow to the stage. These parameters specify an exit condition for the stage.

#### exitActionType

- **Type:** [InvocableActionType (enumeration of type string)](#invocableactiontype-type)
- **Required:** No
- **Description:** The type of the evaluation flow for the custom exit condition. Valid values are:

- `EvaluationFlow`
- This value is available in API version 61.0 and later.

#### exitConditionLogic

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Defines how the stage exit conditions are evaluated.
- **Possible values:**
  - **And**
  - **Or**
  - **Custom logic, such as (1 AND (2 OR 3))**
  - **Formula**

#### exitConditions

- **Type:** [FlowCondition[]](#flowcondition-type)
- **Required:** No
- **Description:** An array of requirements that must be met to exit the stage.

#### faultConnector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Not used.

#### stageSteps

- **Type:** [FlowStageStep[]](#flowstagestep-type)
- **Required:** No
- **Description:** An array of stage step resources.

## FlowOutputFieldAssignment Type

Assigns a record field’s value to a variable that can be used elsewhere in the flow.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### assignToReference

- **Type:** string
- **Required:** Yes
- **Description:** Required. Reference to the variable where you want to store the value of the record field.

#### field

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the field whose value is to be assigned after a record lookup.

## FlowRecordCreate Type

Create a record in the database using values from the flow.

**note:** The flow record `create`, `lookup`, `update`, and `delete` operations are different from the CRUD-based metadata calls `create()`, ` retrieve()`, `update()`, and `delete()`. The flow record methods apply to record operations from within a flow, which aren’t the same as doing any metadata calls to CRUD setup entities.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

**note:** The flow record `create` , `lookup` , `update` , and `delete` operations are different from the CRUD-based metadata calls `create()` , `retrieve()` , `update()` , and `delete()` . The flow record methods apply to record operations from within a flow, which aren’t the same as doing any metadata calls to CRUD setup entities.

### Fields

#### assignRecordIdToReference

- **Type:** string
- **Required:** No
- **Description:** Reference to the variable where you want to store the ID after the record is created.

#### connector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute after creating the record.

#### doesUpsert

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Indicates whether the element creates or updates records. The default value is `false`, indicating that the element only creates records.

#### doesUpsertAllOrNone

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Indicates whether the element creates or updates records only if all records are created or updated successfully. If set to `true` and a record fails, then the transaction rolls back and no records are created or updated.

If set to `false`, the transaction creates or updates only the records that are successful. The default value is `true`.

#### faultConnector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute if the attempt to create a record results in an error.

#### filterLogic

- **Type:** string
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** The filter logic applied to the filter condition requirements. To require all conditions, use `AND`. To require any conditions, use `OR`. For custom condition logic, enter the entire logic string. For example, `1 AND 2 OR (3 AND 4)`.

#### filters

- **Type:** [FlowRecordFilter[]](#flowrecordfilter-type)
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** An array that specifies the criteria to select which records to create or update in the database.

#### inputAssignments

- **Type:** [FlowInputFieldAssignment[]](#flowinputfieldassignment-type)
- **Required:** No
- **Description:** An array that assigns values to the specified fields of the record being created.

#### inputReference

- **Type:** string
- **Required:** No
- **Description:** Specifies the record variable whose field values are used to populate the new record’s fields.

#### object

- **Type:** string
- **Required:** No
- **Description:** Required. The object type that the element creates.

#### operationMultMatchingRecords

- **Type:** string (enumeration of type string)
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** The operation to perform if multiple matching records are found.
- **Possible values:**
  - **None**
  - **UpdateAllRecords**
  - **UpdateLatestRecord**

#### operationOneMatchingRecord

- **Type:** string (enumeration of type string)
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** The operation to perform if one matching record is found.
- **Possible values:**
  - **None**
  - **UpdateAllRecords**

#### operationZeroMatchingRecords

- **Type:** string (enumeration of type string)
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** The operation to perform if no matching records are found.
- **Possible values:**
  - **None**

#### storeOutputAutomatically

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether the record ID is automatically available in the flow without creating any variables. When the value is `true`, you can reference the record ID by specifying the API name of the Create Records element in the flow. The default value is `false`. When the value is `false`, create a variable to store the record ID.

#### upsertExternalIdField

- **Type:** string
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** If `doesUpsert` is `true`, specifies the external ID field on the record. You can provide a value for this property or for the Upsert Standard ID Field property, but not both.

#### upsertStandardIdField

- **Type:** string
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** If `doesUpsert` is `true`, specifies the standard ID field like Account ID on the object. You can provide a value for this property or for the Upsert External ID Field property, but not both.

## FlowRecordDelete Type

Deletes one or more records in the database.

**note:** The flow record `create`, `lookup`, `update`, and `delete` operations are different from the CRUD-based metadata calls `create()`, `retrieve()`, `update()`, and `delete()`. The flow record methods apply to record operations from within a flow, which aren’t the same as doing any metadata calls to CRUD setup entities.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

**note:** The flow record `create` , `lookup` , `update` , and `delete` operations are different from the CRUD-based metadata calls `create()` , `retrieve()` , `update()` , and `delete()` . The flow record methods apply to record operations from within a flow, which aren’t the same as doing any metadata calls to CRUD setup entities.

### Fields

#### connector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute after deleting the record.

#### faultConnector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute if the attempt to delete a record results in an error.

#### filterLogic

- **Type:** string
- **Required:** No

#### filters

- **Type:** [FlowRecordFilter[]](#flowrecordfilter-type)
- **Required:** No
- **Description:** An array that specifies the criteria used to select which records to delete from the database. For example, delete accounts whose last activity was older than a specified date.

#### inputReference

- **Type:** string
- **Required:** No
- **Description:** Specifies the record variable whose record ID is used to identify which record to delete in the database.

#### object

- **Type:** string
- **Required:** No
- **Description:** Required. The name of the object whose records are deleted.

## FlowRecordFilter Type

Sets the criteria for searching records in the database.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### field

- **Type:** string
- **Required:** No
- **Description:** Required. The field to be used for filtering records.

#### operator

- **Type:** FlowRecordFilterOperator (enumeration of type string)
- **Required:** No
- **Description:** Required.
- **Possible values:**
  - **EqualTo**
  - **NotEqualTo**
  - **GreaterThan**
  - **LessThan**
  - **GreaterThanOrEqualTo**
  - **LessThanOrEqualTo**
  - **StartsWith**
  - **EndsWith**
  - **Contains**
  - **IsNull**

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** Reference or value used with the field and operator to filter records.

## FlowRecordLookup Type

Finds records in the database and stores their field values in the flow. Corresponds to a Get Records element in Flow Builder.

**note:** The flow record `create`, `lookup`, `update`, and `delete` operations are different from the CRUD-based metadata calls `create()`, `retrieve()`, `update()`, and `delete()`. The flow record methods apply to record operations from within a flow, which aren’t the same as doing any metadata calls to CRUD setup entities.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

**note:** The flow record `create` , `lookup` , `update` , and `delete` operations are different from the CRUD-based metadata calls `create()` , `retrieve()` , `update()` , and `delete()` . The flow record methods apply to record operations from within a flow, which aren’t the same as doing any metadata calls to CRUD setup entities.

### Fields

#### assignNullValuesIfNoRecordsFound

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 30.0
- **Description:** Specifies that all values are set to `null` when no record is found. Supported only when `storeOutputAutomatically` is `false`.

#### connector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute after getting records from the database.

#### faultConnector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute if the attempt to get records results in an error.

#### filterLogic

- **Type:** string
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** The filter logic that’s applied to the filter condition requirements. To require all conditions, use `AND`. To require any conditions, use `OR`. For custom condition logic, enter the entire logic string. For example, `1 AND 2 OR (3 AND 4)`.

#### filters

- **Type:** [FlowRecordFilter[]](#flowrecordfilter-type)
- **Required:** No
- **Description:** An array that specifies the criteria used to select the record from the database.

If the filters return more than one record, they’re sorted according to the specified `sortField` and `sortOrder`. If `outputReference` specifies a non-collection record variable or if `getFirstRecordOnly` is `true`, only the first record in the sorted list is selected.

If `sortField` or `sortOrder` isn’t specified, records aren’t returned in any particular order. If `outputReference` specifies a non-collection record variable or if `getFirstRecordOnly` is `true`, only the first record in the unsorted list is selected.

#### getFirstRecordOnly

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether to store field values for only one record, even when multiple records meet the filter criteria. Supported only when `storeOutputAutomatically` is `true`. When `storeOutputAutomatically` is `false`, what determines whether one or multiple records are stored is whether `outputReference` specifies a record variable or a record collection variable.

#### limit

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Specifies the maximum number of records to store. Valid values are between 2 and 20,000. Supported only when `getFirstRecordOnly` is false.

#### object

- **Type:** string
- **Required:** No
- **Description:** Name of the object from which to select the record.

#### outputAssignments

- **Type:** [FlowOutputFieldAssignment[]](#flowoutputfieldassignment-type)
- **Required:** No
- **Description:** An array that assigns fields from the selected record to variables that can be used elsewhere in the flow. Supported only when `storeOutputAutomatically` is `false`.

#### outputReference

- **Type:** string
- **Required:** No
- **Description:** Specifies the record variable or record collection variable that stores the queried fields’ values. Supported only when `storeOutputAutomatically` is `false`.

#### queriedFields

- **Type:** string[]
- **Required:** No
- **Description:** An array that specifies which fields from the selected record are saved to the specified record variable.

#### relatedRecords

- **Type:** [FlowRelatedRecordLookup[]](#flowrelatedrecordlookup-type)
- **Required:** No
- **Description:** An array that specifies the related records to look up in the database.

#### sortField

- **Type:** string
- **Required:** No
- **Introduced:** API version 25.0
- **Description:** The field that’s used for sorting the records that meet the filter criteria. If this field isn’t specified, the returned records aren’t sorted.

You can only sort records by fields that have the `Sort` API field property, as specified in [SOAP API](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/).

#### sortOrder

- **Type:** [SortOrder (enumeration of type string)](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-report.md#sortorder-type)
- **Required:** No
- **Introduced:** API version 25.0
- **Description:** Order in which to sort the records. If this field isn’t specified, then the results aren’t sorted.
- **Possible values:**
  - **Asc** — Ascending
  - **Desc** — Descending

#### storeOutputAutomatically

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether the returned records’ field values are automatically available in the flow without creating any variables. When the value is `true`, the flow can reference a field by specifying the `name` of the Get Records element and the record field, such as `Get_Contacts.AccountId`. Supported only when `processType` is `Flow` or `AutoLaunchedFlow`.

## FlowRecordRollback Type

Rolls back the current transaction and cancels its pending record changes. Corresponds to the Roll Back Records element in Flow Builder. Available only in screen flows.

This metadata type is available in API version 52.0 and later.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

### Fields

#### connector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute after rolling back the current transaction.

## FlowRecordUpdate Type

Finds records in the database and updates them with values from the flow.

**note:** The flow record `create`, `lookup`, `update`, and `delete` operations are different from the CRUD-based metadata calls `create()`, `retrieve()`, `update()`, and `delete()`. The flow record methods apply to record operations from within a flow, which aren’t the same as doing any metadata calls to CRUD setup entities.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

**note:** The flow record `create` , `lookup` , `update` , and `delete` operations are different from the CRUD-based metadata calls `create()` , `retrieve()` , `update()` , and `delete()` . The flow record methods apply to record operations from within a flow, which aren’t the same as doing any metadata calls to CRUD setup entities.

### Fields

#### connector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute after completing the record update.

#### faultConnector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute if the attempt to update a record results in an error.

#### filterLogic

- **Type:** string
- **Required:** No

#### filters

- **Type:** [FlowRecordFilter[]](#flowrecordfilter-type)
- **Required:** No
- **Description:** An array that specifies the criteria used to select the records to update in the database.

#### inputAssignments

- **Type:** [FlowInputFieldAssignment[]](#flowinputfieldassignment-type)
- **Required:** No
- **Description:** An array that assigns values to the specified fields of the record being updated.

#### inputReference

- **Type:** string
- **Required:** No
- **Description:** Specifies the record variable whose field values are used to update the record’s fields.

#### object

- **Type:** string
- **Required:** No
- **Description:** Required. Name of the object whose records are updated.

## FlowRelatedRecordLookup Type

**note:** This feature is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Finds records in the database that are related to the records specified in FlowRecordLookup and stores their field values in the flow. Corresponds to a Get Records element in Flow Builder.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Version

Beta.

**note:** This feature is a pilot or beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory . Use of this pilot or beta service is at the Customer's sole discretion.

### Fields

#### filterLogic

- **Type:** string
- **Required:** No
- **Description:** The filter logic that’s applied to the filter condition requirements. To require all conditions, use `AND`. To require any conditions, use `OR`. For custom condition logic, enter the entire logic string. For example, `1 AND 2 OR (3 AND 4)`.

#### filters

- **Type:** [FlowRecordFilter[]](#flowrecordfilter-type)
- **Required:** No
- **Description:** An array that specifies the criteria used to select the record from the database.

If the filters return more than one record, they’re sorted according to the specified `sortField` and `sortOrder`. If `outputReference` specifies a non-collection record variable or if `getFirstRecordOnly` is `true`, only the first record in the sorted list is selected.

If `sortField` or `sortOrder` isn’t specified, records aren’t returned in any particular order. If `outputReference` specifies a non-collection record variable or if `getFirstRecordOnly` is `true`, only the first record in the unsorted list is selected.

#### getFirstRecordOnly

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to store field values for only one record, even when multiple records meet the filter criteria. Supported only when `storeOutputAutomatically` is `true`. When `storeOutputAutomatically` is `false`, what determines whether one or multiple records are stored is whether `outputReference` specifies a record variable or a record collection variable.

#### limit

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** Specifies the maximum number of records to store. Valid values are between 2 and 20,000. Supported only when `getFirstRecordOnly` is false.

#### queriedFields

- **Type:** string[]
- **Required:** No
- **Description:** An array that specifies which fields from the selected record are saved to the specified record variable.

#### relatedObject

- **Type:** string
- **Required:** No
- **Description:** Name of the related object from which to select related records.

#### relatedRecords

- **Type:** [FlowRelatedRecordLookup[]](#flowrelatedrecordlookup-type)
- **Required:** No
- **Description:** An array that specifies the related records to look up in the database.

#### relationshipField

- **Type:** string
- **Required:** No
- **Description:** Specifies the API name of the relationship field used to link the object to its related object. This field is required for retrieving related records.

#### sortField

- **Type:** string
- **Required:** No
- **Description:** The field that’s used for sorting the records that meet the filter criteria. If this field isn’t specified, the returned records aren’t sorted.

You can only sort records by fields that have the `Sort` API field property, as specified in [SOAP API](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/).

#### sortOrder

- **Type:** [SortOrder (enumeration of type string)](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-report.md#sortorder-type)
- **Required:** No
- **Description:** Order in which to sort the records. If this field isn’t specified, then the results aren’t sorted.
- **Possible values:**
  - **Asc** — Ascending
  - **Desc** — Descending

## FlowRule Type

Defines the conditions and logic that enables a rule to evaluate to true.

### Parent Type

This type extends [FlowElement](#flowelement-type) and inherits its fields.

### Fields

#### attributes

- **Type:** [FlowAttribute[]](#flowattribute-type)
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** An array of attributes for the flow rule.

#### conditionLogic

- **Type:** string
- **Required:** Yes
- **Description:** Specifies logic for the conditions. Value can be:

- `and`—Evaluates to `true` if all of its conditions are true.
- `or`—Evaluates to `true` if any conditions are true.
- Advanced logic like `1 AND (2 OR 3)`—Evaluates to `true` if the first condition is `true` and either the second or third condition is `true`.
When you use advanced logic, the string can contain up to 1,000 characters.

#### conditions

- **Type:** [FlowCondition[]](#flowcondition-type)
- **Required:** No
- **Description:** An array of conditions for the rule.

#### connector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute if this rule evaluates to `true` in a decision first.

#### doesRequireRecordChangedToMeetCriteria

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** If set to `true`, conditions evaluate to `true` only if the record didn’t meet the required conditions before the triggering update but now meets the conditions after the update.

#### isGroupedConditions

- **Type:** boolean
- **Required:** No

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label for the connector.

## FlowSchedule Type

Specifies when and how frequently to run the flow. This metadata type is available in API version 47.0 and later.

### Fields

#### dayOfMonthToRun

- **Type:** int
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** The number of the day of the month on which the flow runs. For example, `1` is the first day of the month, `2` is the second day of the month, and so on. You can use `-1` for the last day of the month.

#### daysOfWeekToRun

- **Type:** string
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** The number of the days of the week on which the flow is to run. For example, `1`, `2`, `3`, where `1` is Sunday, 2 is Monday, and so on.

#### endDate

- **Type:** date
- **Required:** No
- **Description:** Reserved for future use.

#### endTime

- **Type:** xsd:time
- **Required:** No
- **Description:** Reserved for future use.

#### frequency

- **Type:** FlowStartFrequency (enumeration of type string)
- **Required:** No
- **Description:** Specifies how frequently to run the flow.
- **Possible values:**
  - **Once**
  - **Daily**
  - **Weekly**
  - **OnActivate** — For segment-triggered flows only. This value is available in API version 49.0 and later.
  - **Hourly** — For segment-triggered flows only. This value is available in API version 66.0 and later.
  - **Monthly** — For segment-triggered flows only. This value is available in API version 66.0 and later.
  - **Weekdays** — For segment-triggered flows only. This value is available in API version 66.0 and later.
  - **Yearly** — For segment-triggered flows only. This value is available in API version 66.0 and later.

#### frequencyNumber

- **Type:** int
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** For segment-triggered flows only. The number of times to run the flow for this schedule based on the `frequency` value. For example, if this field is `2`, and `frequency` is `Hourly`, the flow runs every hour for 2 hours . When this number is met, the flow no longer runs for this schedule.

#### startDate

- **Type:** date
- **Required:** No
- **Description:** The date when the flow runs, or when the flow’s run schedule starts recurring.

#### startTime

- **Type:** xsd:time
- **Required:** No
- **Description:** The time of day when the flow runs, based on the org’s default time zone.

## FlowScheduledPath Type

Defines a scheduled path. This metadata type is available in API version 51.0 and later.

### Parent Type

This type extends [FlowElement](#flowelement-type) and inherits its fields.

### Fields

#### connector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute after this scheduled path.

#### label

- **Type:** string
- **Required:** No
- **Description:** Label for the scheduled path.

#### maxBatchSize

- **Type:** int
- **Required:** No
- **Description:** The maximum number of scheduled path interviews to execute in a single batch, from `1` to `200`. Default is `200`.

#### offsetNumber

- **Type:** int
- **Required:** No
- **Description:** Number of months, days, hours, or minutes to offset the time that the scheduled path executes. Negative values offset the time to execute before the provided time. Positive values offset the time to execute after the provided time.

#### offsetUnit

- **Type:** FlowScheduledPathOffsetUnit (enumeration of type string)
- **Required:** No
- **Description:** Specify the time unit used to offset when the scheduled path executes.
- **Possible values:**
  - **Months** — This value is available in API version 56.0 and later.
  - **Days**
  - **Hours**
  - **Minutes**

#### pathType

- **Type:** FlowScheduledPathType (enumeration of type string)
- **Required:** No
- **Description:** The type of scheduled path. `null` is used for time-triggered and record-triggered paths. The default value is `null`.
- **Possible values:**
  - **AsyncAfterCommit** — The scheduled path runs asynchronously after a save.

#### recordField

- **Type:** string
- **Required:** No
- **Description:** Field used to determine when the scheduled path executes. The field’s object is defined in [FlowStart](#flowstart-type).

#### timeSource

- **Type:** FlowScheduledPathTimeSource (enumeration of type string)
- **Required:** No
- **Description:** Specify if a field or event is used to determine when the scheduled path executes.
- **Possible values:**
  - **RecordField**
  - **RecordTriggerEvent**

## FlowScreen Type

Screens capture information from users and display information to users.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

### Fields

#### actions

- **Type:** [FlowScreenAction[]](#flowscreenaction-type)
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** An array of screen actions.

#### allowBack

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 26.0
- **Description:** Indicates whether to show (`true`) or hide (`false`) the **Previous** button on the screen at runtime. When true, the **Previous** button appears only if the user visited a previous screen in the flow path and if `showFooter` for the screen is set to `true`. Set this field to false when revisiting the previous screen triggers an action that you don’t want repeated, such as a credit card transaction.

Default: `true`

You can set either `allowBack` or `allowFinish` to false, but not both.

#### allowFinish

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 26.0
- **Description:** Indicates whether to show (`true`) or hide (`false`) the **Finish** button on the screen at runtime. When `true`, the **Finish** button appears only if the screen element is the end of a flow path, and if `showFooter` for the screen is set to `true`. The default value is `true`.

Set to `false` if user is required to go back to a previous screen to continue or complete the flow. For example, don’t include a **Finish** button on a screen that tells the user to go back and make corrections on a previous screen.

You can set `allowBack` or `allowFinish` to `false`, but not both.

#### allowPause

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 33.0
- **Description:** Indicates whether to show (`true`) or hide (`false`) the **Pause** button on the screen at runtime. The default value is `true`.

A flow screen displays the **Pause** button if all these conditions are `true`.

- **Let users pause flows** is enabled in the organization’s process automation settings.
- `allowPause` for the screen is set to `true`.
- If the flow is embedded in a Visualforce page, the <flow:interview> component has its `showAllowPause` attribute set to `true`.
- The `showFooter` field for the screen is set to `true`.

#### backButtonLabel

- **Type:** string
- **Required:** No
- **Description:** A label for the Back button.

#### connector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute after the screen node.

#### fields

- **Type:** [FlowScreenField[]](#flowscreenfield-type)
- **Required:** No
- **Description:** An array of fields to display on the screen.

#### helpText

- **Type:** string
- **Required:** No
- **Description:** Text that appears if the end user clicks a link for help text.

Supports merge fields in API version 26.0 and later.

#### isAsyncLoadingScreen

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to show (true) or hide (false) the loading screen when the async action runs. The default value is true.

#### loadingMessage

- **Type:** string
- **Required:** No
- **Description:** A message displayed on the loading screen while the async action runs. This field applies only when isAsyncLoadingScreen is set to true.

#### nextOrFinishButtonLabel

- **Type:** string
- **Required:** No
- **Description:** A label for the Next or Finish button.

#### pauseButtonLabel

- **Type:** string
- **Required:** No
- **Description:** A label for the Pause button.

#### pausedText

- **Type:** string
- **Required:** No
- **Introduced:** API version 33.0
- **Description:** A confirmation message that appears when an end user clicks **Pause**.

#### rules

- **Type:** [FlowScreenRule[]](#flowscreenrule-type)
- **Required:** No
- **Description:** Reserved for future use.

#### showFooter

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 42.0
- **Description:** Indicates whether to show (`true`) or hide (`false`) the screen’s footer at Lightning runtime. Classic runtime isn’t supported. The default value is `true`.

The footer includes navigation actions for the screen. If `showFooter` is hidden, use Lightning components on the screen to show navigation actions.

#### showHeader

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 42.0
- **Description:** Indicates whether to show (`true`) or hide (`false`) the screen’s header at Lightning runtime. Classic runtime isn’t supported. The default value is `true`.

The header includes access to help text for the screen. If `showHeader` is hidden, use Lightning components on the screen to show help text.

#### stageReference

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** The API name of the stage resource that’s associated with the screen.

#### styleSettings

- **Type:** [FlowScreenStyleSetting[]](#flowscreenstylesetting-type)
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** An array of flow screen style settings to customize the visual experience of a screen at run time.

#### triggers

- **Type:** [FlowScreenTrigger[]](#flowscreentrigger-type)
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** An array of triggers configured for a flow screen field or a flow screen field attribute.

## FlowScreenAction Type

Defines an action that can be triggered by one or more flow screen components.

This metadata type is available in API version 59.0 and later.

### Parent Type

This type extends [FlowElement](#flowelement-type) and inherits its fields.

### Fields

#### actionName

- **Type:** string
- **Required:** No
- **Description:** Required. The API name of the flow screen action.

#### actionType

- **Type:** [InvocableActionType (enumeration of type string)](#invocableactiontype-type)
- **Required:** No
- **Description:** Required. The flow screen action type.
- **Possible values:**
  - **flow** — Invokes an autolaunched flow.

#### inputParameters

- **Type:** [FlowScreenActionInputParameter[]](#flowscreenactioninputparameter-type)
- **Required:** No
- **Description:** An array of input parameters from the flow to the flow screen action.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Requiired. The label of the flow screen action.

#### nameSegment

- **Type:** string
- **Required:** No
- **Description:** The API name of the flow screen action.

#### versionString

- **Type:** string
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Specifies the version of the screen action to be invoked.

## FlowScreenActionInputParameter Type

Defines an iput parameter for a flow screen action.

This metadata type is available in API version 59.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### name

- **Type:** string
- **Required:** Yes

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No

## FlowScreenField Type

Represents a screen component. See [Salesforce Help: Standard Flow Screen Components](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp.htm).

### Parent Type

This type extends [FlowElement](#flowelement-type) and inherits its fields.

### Fields

#### attributes

- **Type:** [FlowAttribute[]](#flowattribute-type)
- **Required:** No

#### choiceReferences

- **Type:** string[]
- **Required:** No
- **Description:** An array of references to FlowChoices or FlowDynamicChoiceSets. The resulting choice options appear in the order specified in this array, where the element at index 0 provides the top-most choice option. Supported for these types of screen components.

- RadioButtons
- DropdownBox
- MultiSelectCheckboxes
- MultiSelectPicklist

Multi-select checkboxes and multi-select picklist fields are available in API version 26.0 and later.

#### dataType

- **Type:** FlowDataType (enumeration of type string)
- **Required:** No
- **Description:** Data type of the screen component. Only supported for the InputField, RadioButtons, and DropdownBox types of screen components. Valid data types are:

Boolean input fields, which appear as checkbox fields at runtime, are available in API version 26.0 and later.

Only the string data type is supported for multi-select checkboxes and multi-select picklist fields. Multi-select fields are available in API version 26.0 and later.

Date/time input fields are available in API version 43.0 and later.
- **Possible values:**
  - **Boolean**
  - **Currency**
  - **Date**
  - **DateTime**
  - **Number**
  - **String**
  - **Time**

#### dataTypeMappings

- **Type:** [FlowDataTypeMapping[]](#flowdatatypemapping-type)
- **Required:** No
- **Description:** Reserved for future use.

#### defaultSelectedChoiceReference

- **Type:** string
- **Required:** No
- **Description:** The name of the FlowChoice element to use as the default value for the screen component. Supported for these types of screen components.

- RadioButtons
- DropdownBox
- MultiSelectCheckboxes
- MultiSelectPicklist

For DropdownBox field types only, if `defaultSelectedChoiceReference` is empty or null, the reference at index 0 of `choiceReferences` is used as the default value.

You can specify only one FlowChoice element as the default value for multi-select checkboxes and multi-select picklist fields. Multi-select fields are available in API version 26.0 and later.

#### defaultValue

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** The value that is used by default when the screen component requires users to provide input. Only supported for InputField, LargeTextArea, and PasswordField.

#### extensionName

- **Type:** string
- **Required:** No
- **Introduced:** API version 42.0
- **Description:** The name of the Lightning component to display.

#### fields

- **Type:** [FlowScreenField[]](#flowscreenfield-type)
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** An array of columns to display in a section, or an array of fields to display in a column.

#### fieldText

- **Type:** string
- **Required:** No
- **Description:** Field label that is displayed on the screen. Supports merge fields.

#### fieldType

- **Type:** FlowScreenFieldType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of field to display on a flow screen.

At runtime, each multi-select field stores its field value as a concatenation of the user-selected choice values, separated by semicolons. Any semicolons in the selected choice values are removed when added to the multi-select field value.
- **Possible values:**
  - **DisplayText**
  - **InputField**
  - **LargeTextArea**
  - **PasswordField**
  - **RadioButtons**
  - **DropdownBox**
  - **MultiSelectCheckboxes** — This value is available in API version 26.0 and later.
  - **MultiSelectPicklist** — This value is available in API version 26.0 and later.
  - **ComponentInstance** — This value is available in API version 42.0 and later.
  - **ComponentChoice** — and `ComponentInput`—This value is available in API version 48.0 and later for the `Survey` `processType` value only.
  - **Region** — Specifies that a screen field in a section is a column. This value is available in API version 51.0 and later.
  - **RegionContainer** — Specifies that a screen field is a section. This value is available in API version 51.0 and later.
  - **ObjectProvided** — Specifies that a screen field is a field from a Salesforce object. This value is available in API version 51.0 and later.

#### helpText

- **Type:** string
- **Required:** No
- **Description:** Text that appears if the end user clicks the help icon (info) for the screen component.

Supports merge fields in API version 26.0 and later.

#### inputParameters

- **Type:** [FlowScreenFieldInputParameter[]](#flowscreenfieldinputparameter-type)
- **Required:** No
- **Introduced:** API version 42.0
- **Description:** An array of input parameters. Supported only when `fieldType` is `ComponentInstance`.

#### inputsOnNextNavToAssocScrn

- **Type:** FlowScreenFieldInputsRevisited (enumeration of type string)
- **Required:** No
- **Description:** Controls whether the flow remembers the input value if the user moves to any screen and then returns to the screen component.

The default value is `UseStoredValues`.

This property applies to screen components in API version 51.0 and later and to record fields on flow screens in API version 57.0 and later.
- **Possible values:**
  - **UseStoredValues** — Uses values from when the user last visited this screen.
  - **ResetValues** — Refreshes inputs to incorporate changes elsewhere in the flow.

#### isDisabled

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No

#### isReadOnly

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No

#### isRequired

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the user must select a choice or provide input. Not supported for DisplayText or boolean inputField.

#### isVisible

- **Type:** boolean
- **Required:** No

#### objectFieldReference

- **Type:** string
- **Required:** No
- **Description:** Specifies the Salesforce object field for an ObjectProvided field.

#### outputParameters

- **Type:** [FlowScreenFieldOutputParameter[]](#flowscreenfieldoutputparameter-type)
- **Required:** No
- **Introduced:** API version 42.0
- **Description:** An array of output parameters. Supported only when `fieldType` is `ComponentInstance` and when `storeOutputAutomatically` is `false`.

#### regionContainerType

- **Type:** FlowRegionContainerType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** Stores information about a section component header. Possible values include:

Available only when the component type is `Section`.
- **Possible values:**
  - **SectionWithHeader**
  - **SectionWithoutHeader**

#### scale

- **Type:** int
- **Required:** No
- **Description:** Controls the number of digits to the right of the decimal point up to 17 places. If you leave this field blank or set it to zero, only whole numbers appear when your flow runs.

Available only when the data type is Number or Currency. Corresponds to the Decimal Places field in Flow Builder.

#### sourceTemplateApiName

- **Type:** string
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** The API name of the template specified by the provider.

#### sourceTemplateProviderType

- **Type:** string
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** The API name of the source that provides the template.

#### storeOutputAutomatically

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether the screen component’s output parameters are automatically available in the flow without creating any variables. When the value is `true`, you can reference an output parameter by specifying the `name` of the screen component and the output parameter, such as `Mailing_Address.City`.

Supported only when `fieldType` is `ComponentInstance`.

#### styleProperties

- **Type:** [FlowScreenFieldStyleProperties](#flowscreenfieldstyleproperties-type)
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Specifies the style properties of a screen component.

#### validationRule

- **Type:** [FlowInputValidationRule](#flowinputvalidationrule-type)
- **Required:** No
- **Description:** A rule that’s used to validate the user input when the screen component is of type InputField, LargeTextArea, or PasswordField.

#### visibilityRule

- **Type:** [FlowVisibilityRule](#flowvisibilityrule-type)
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** A condition-based rule that’s used to render or hide the screen component.

## FlowScreenFieldInputParameter Type

Defines an input parameter from the flow to the extension. FlowScreenFieldInputParameter is available in API version 42.0.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Unique name for the input parameter.

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** Defines the value of the input parameter.

## FlowScreenFieldOutputParameter Type

Defines an output parameter from the extension to the flow. FlowScreenFieldOutputParameter is available in API version 42.0.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### assignToReference

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the variable to which you want to assign the output parameter value.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Unique name for the output parameter.

## FlowScreenFieldStyleProperties Type

Defines how a screen component looks on a screen element at run time.

This metadata type is available in API version 64.0 and later.

### Fields

#### styleSettings

- **Type:** [FlowScreenStyleSetting[]](#flowscreenstylesetting-type)
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** An array of flow screen style settings to customize the visual experience of a screen component at run time.

#### verticalAlignment

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** Yes
- **Description:** The vertical alignment of the screen component. Valid values are `top`, `middle`, `bottom`.

#### width

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** Yes
- **Description:** The number of columns the width of the screen component fills up in a screen element's 12-column wide spatial grid. Valid values are numbers `1` through `12`.

## FlowScreenRule Type

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### conditionLogic

- **Type:** string
- **Required:** No

#### conditions

- **Type:** [FlowCondition[]](#flowcondition-type)
- **Required:** No

#### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

#### ruleActions

- **Type:** [FlowScreenRuleAction[]](#flowscreenruleaction-type)
- **Required:** No

## FlowScreenRuleAction Type

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### attribute

- **Type:** string
- **Required:** Yes

#### fieldReference

- **Type:** string
- **Required:** Yes

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No

## FlowScreenStyleSetting Type

A style setting for a flow screen or flow screen component.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Version

Introduced in API version 66.0.

### Fields

#### propertyName

- **Type:** string
- **Required:** Yes
- **Description:** The name of the screen style property such as, `--slds-c-input-color-border`.

#### propertyValue

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** Yes
- **Description:** Defines the value for the screen style property such as, `<stringValue>#4AC7CA</stringValue>`.

#### scope

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Specifies where the style setting is applied on a screen. Valid values: Not supported for screen components.
- **Possible values:**
  - **Container**
  - **Header**
  - **NextOrFinish**
  - **Previous**
  - **Pause**

## FlowScreenTrigger Type

Defines an event handler for a flow screen component.

This metadata type is available in API version 59.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### eventName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The API name of the event from eventSource that the trigger listens for.

#### eventSource

- **Type:** string
- **Required:** Yes
- **Description:** Required. The screen field, screen field attribute, action, or action attribute where eventName takes place.

#### handlers

- **Type:** [FlowScreenTriggerHandler[]](#flowscreentriggerhandler-type)
- **Required:** No
- **Description:** An array of flow screen handlers to conditionally run when the configured event is recevied.

## FlowScreenTriggerHandler Type

Defines conditions for a flow screen trigger handler.

This metadata type is available in API version 59.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### conditionLogic

- **Type:** string
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Specifies logic for the conditions. Valid values are:

- `and`—Evaluates to `true` only if all its conditions evaluate to true
- `or`—Evaluates to `true` if any of its conditions evaluate to true
- Advanced logic like `1 AND (2 OR 3)`—Evaluates to `true` if the first condition is `true` and either the second or third condition if `true`.
When you use advanced logic, the string must consist of 1,000 or fewer characters.

#### conditions

- **Type:** [FlowCondition[]](#flowcondition-type)
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** An array of conditions that must be `true` to trigger the handler.

#### initBehavior

- **Type:** string (enumeration of type string)
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Specifies when to run screen actions after a screen loads.
- **Possible values:**
  - **runOnLoad** — Run screen actions the first time a screen is visited, regardless of the occurrence of any triggering events.
  - **runOnRevisit** — Run screen actions every time a screen is revisited by the user clicking **Next**, regardless of the occurrence of any triggering events.

#### screenActionName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The API name of the FlowScreenAction to run when conditions are met.

## FlowStage Type

A section of your flow that can be represented in the UI, such as with breadcrumbs.

When an interview starts, any stages where `isActive` is `true` are added to the `$Flow.ActiveStages` global variable, which holds a collection of stages. Each stage’s `stageOrder` determines the order they’re added in. The stage with the lowest `stageOrder` is assigned to the `$Flow.CurrentStage` global variable.

### Parent Type

This type extends [FlowElement](#flowelement-type) and inherits its fields.

### Fields

#### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether the stage is active by default.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** A user-friendly label for this stage.

#### stageOrder

- **Type:** int
- **Required:** Yes
- **Description:** Indicates how the stage is ordered against other stages. The `stageOrder` value must be unique within the flow.

## FlowStageStep Type

A step resource defines a step within a stage node. This metadata type is available in API version 53.0 and later.

### Parent Type

This type extends [FlowElement](#flowelement-type) and inherits its fields.

### Fields

#### actionName

- **Type:** string
- **Required:** No
- **Description:** Required. Name of the flow associated with the step.

#### actionType

- **Type:** [InvocableActionType (enumeration of type string)](#invocableactiontype-type)
- **Required:** No
- **Description:** Required. The type of the step.
- **Possible values:**
  - **stepApproval** — An Approval step available only for flow approval processes. This value is available in API version 62.0 and later.
  - **stepBackground** — A Background step available for both flow approval processes and orchestrations.
  - **stepInteractive** — An Interactive step available only for orchestrations.
  - **stepMuleSoft** — A MuleSoft step available only for orchestrations.

#### assignees

- **Type:** [FlowStageStepAssignee[]](#flowstagestepassignee-type)
- **Required:** No
- **Description:** An array of users, groups, or queues that are assigned to complete the interactive step.

#### autoApprovalActionInputParameters

- **Type:** [FlowStageStepAutoApprovalActionInputParameter[]](#flowstagestepautoapprovalactioninputparameter-type)
- **Required:** No

#### autoApprovalActionName

- **Type:** string
- **Required:** No

#### autoApprovalActionOutputParameters

- **Type:** [FlowStageStepAutoApprovalActionOutputParameter[]](#flowstagestepautoapprovalactionoutputparameter-type)
- **Required:** No

#### autoApprovalActionType

- **Type:** [InvocableActionType (enumeration of type string)](#invocableactiontype-type)
- **Required:** No

#### canAssigneeEdit

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for future use.

#### debugSimulateStep

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** Specifies whether to run the step in rollback mode.

#### entryActionInputParameters

- **Type:** [FlowStageStepEntryActionInputParameter[]](#flowstagestepentryactioninputparameter-type)
- **Required:** No
- **Description:** An array of input parameters from the step to the evaluation flow that are used as an entry condition for the step.

#### entryActionName

- **Type:** string
- **Required:** No
- **Description:** The name of the evaluation flow used as an entry condition for the step.

#### entryActionOutputParameters

- **Type:** [FlowStageStepEntryActionOutputParameter[]](#flowstagestepentryactionoutputparameter-type)
- **Required:** No
- **Description:** An array of output parameters from the evaluation flow to the step used to determine if the step can be started.

#### entryActionType

- **Type:** [InvocableActionType (enumeration of type string)](#invocableactiontype-type)
- **Required:** No
- **Description:** The type of the evaluation flow used as a custom entry condition for the step.
- **Possible values:**
  - **EvaluationFlow**

#### entryConditionLogic

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Defines how the entry requirements for a step are evaluated.
- **Possible values:**
  - **And**
  - **Or**
  - **Custom logic, such as (1 AND (2 OR 3))**
  - **Formula**

#### entryConditions

- **Type:** [FlowCondition[]](#flowcondition-type)
- **Required:** No
- **Description:** An array of requirements that must be met to start the step.

#### exitActionInputParameters

- **Type:** [FlowStageStepExitActionInputParameter[]](#flowstagestepexitactioninputparameter-type)
- **Required:** No
- **Description:** An array of input parameters from the step to the evaluation flow. These parameters specify an exit condition for the step.

#### exitActionName

- **Type:** string
- **Required:** No
- **Description:** The name of the step exit evaluation flow.

#### exitActionOutputParameters

- **Type:** [FlowStageStepExitActionOutputParameter[]](#flowstagestepexitactionoutputparameter-type)
- **Required:** No
- **Description:** An array of output parameters from the evaluation flow to the step. These parameters specify an exit condition for the step.

#### exitActionType

- **Type:** [InvocableActionType (enumeration of type string)](#invocableactiontype-type)
- **Required:** No
- **Description:** The type of the evaluation flow used as a custom exit condition for the step. The only possible value are: .
- **Possible values:**
  - **EvaluationFlow**

#### exitConditionLogic

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Defines how the exit requirements for an interactive step are evaluated.
- **Possible values:**
  - **And**
  - **Or**
  - **Custom logic, such as (1 AND (2 OR 3))**
  - **Formula**

#### exitConditions

- **Type:** [FlowCondition[]](#flowcondition-type)
- **Required:** No
- **Description:** An array of requirements to be met for exiting an interactive step.

#### inputParameters

- **Type:** [FlowStageStepInputParameter[]](#flowstagestepinputparameter-type)
- **Required:** No
- **Description:** An array of input parameters from the step to its associated flow.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for the step.

#### outputConfigParams

- **Type:** [FlowStageStepOutputConfigParam[]](#flowstagestepoutputconfigparam-type)
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** An array of mock output values to use to debug the step in rollback mode.

#### outputParameters

- **Type:** [FlowStageStepOutputParameter[]](#flowstagestepoutputparameter-type)
- **Required:** No
- **Description:** An array of output parameters from a flow to its associated step.

#### requiresAsyncProcessing

- **Type:** boolean
- **Required:** No
- **Description:** Not used in API version 63.0.

#### requiresMultiMemberApproval

- **Type:** string (enumeration of type string)
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Indicates whether an approval step assigned to a group requires all group members to approve.
- **Possible values:**
  - **0** — A single group member, queue member, or delegate approves or rejects the approval work item, which approves or rejects the approval step.
  - **100** — All group members or their delegates approve their child approval work items to approve the step. If any group member or delegate rejects their child approval work item, the approval step is rejected.

#### runAsUser

- **Type:** boolean
- **Required:** No

#### shouldLock

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for future use.

#### sldsIcon

- **Type:** string
- **Required:** No

#### stepSubtype

- **Type:** FlowElementSubtype (enumeration of type string)
- **Required:** No
- **Description:** Reserved for internal use.

## FlowStageStepAssignee Type

An assignee associated with an Interactive step. Applicable only for interactive steps. This metadata type is available in API version 53.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### assignee

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** Names of the user, group, or queue assigned to the interactive step.

#### assigneeType

- **Type:** FlowStageStepAssigneeType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of the assignee associated with the interactive step.
- **Possible values:**
  - **Group**
  - **Queue**
  - **User**
  - **invalid—** — This value is available in API version 61.0 and later.

## FlowStageStepAutoApprovalActionInputParameter Type

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### name

- **Type:** string
- **Required:** Yes

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No

## FlowStageStepAutoApprovalActionOutputParameter Type

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### assignToReference

- **Type:** string
- **Required:** Yes

#### name

- **Type:** string
- **Required:** Yes

## FlowStageStepEntryActionInputParameter Type

Defines an input parameter from the step to its associated evaluation flow. This metadata type is available in API version 53.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The unique name for the input parameter of the evaluation flow used by a step as an entry condition.

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** Defines the value of the input parameter of the evaluation flow used by a step as an entry condition.

## FlowStageStepEntryActionOutputParameter Type

Defines an output parameter from an evaluation flow used to determine if the step meets entry criteria. This metadata type is available in API version 53.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### assignToReference

- **Type:** string
- **Required:** Yes
- **Description:** Reserved for future use.

#### name

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. A unique name for the output parameter of the evaluation flow used by a step as an entry condition.
- **Possible values:**
  - **isOrchestrationConditionMet**

## FlowStageStepExitActionInputParameter Type

Defines an input parameter from the stage or step to its associated evaluation flow. This metadata type is available in API version 53.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. A unique name for the input parameter of the evaluation flow used by a stage or step as an exit condition.

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** Defines the value of the input parameter of the evaluation flow used by a stage or step as an exit condition.

## FlowStageStepExitActionOutputParameter Type

Defines an output parameter from an evaluation flow used to determine if the stage or step meets exit criteria. This metadata type is available in API version 53.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### assignToReference

- **Type:** string
- **Required:** Yes
- **Description:** Reserved for future use.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. A unique name for the output parameter of the evaluation flow used by a stage or step as an exit condition. The only possible value is `isOrchestrationConditionMet`.

## FlowStageStepInputParameter Type

Defines an input parameter from the step to the flow. This metadata type is available in API version 53.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Unique name for the input parameter for a flow associated with the step.

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** Defines the value of the input parameter of the flow associated with a step.

## FlowStageStepOutputConfigParam Type

Defines a mock output value for a step. This metadata type is available in API version 65.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Unique name for the mock output value associated with the step.

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** Yes
- **Description:** Required. Defines the value of the mock output value. For enhanced security and data privacy, don't store personal identifiable information in this field.

## FlowStageStepOutputParameter Type

Defines an output parameter from the step to the flow. This metadata type is available in API version 53.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### assignToReference

- **Type:** string
- **Required:** Yes
- **Description:** Reserved for future use.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Unique name for the output parameter for a flow associated with the step.

## FlowStart Type

Represents the flow’s Start element, which specifies how the flow starts. In an autolaunched flow, the Start element also defines when and how frequently to run the flow. To run the flow only for specific records, the Start element can define filter criteria.

This metadata type is available in API version 47.0 and later.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

### Fields

#### activation

- **Type:** string
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** The ID of the activation that triggers the flow.

#### activationDef

- **Type:** string
- **Required:** No

#### activationTemplate

- **Type:** string
- **Required:** No
- **Description:** The name of the activation template that determines the contact point for each channel configured in the activation template for a segment-triggered flow. This field is available in 66.0 and later.

#### capabilityTypes

- **Type:** [FlowCapability[]](#flowcapability-type)
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** An array of capabilities that can pass data with the flow. Only one capability is supported in API version 60.0 and later.

#### conditionLogic

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Defines how the filtering conditions are evaluated.
- **Possible values:**
  - **And**
  - **Or**

#### conditions

- **Type:** [FlowCondition[]](#flowcondition-type)
- **Required:** No
- **Description:** An array of conditions that must be true for the event to trigger.

#### connector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which element to execute first.

#### contactPointDedupeWindowDays

- **Type:** int
- **Required:** No

#### dataGraph

- **Type:** string
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** The data graph associated with the flow. Reference fields from this data graph throughout the flow.

#### dataLookups

- **Type:** [FlowDataLookup[]](#flowdatalookup-type)
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** An array of data lookups that define how to retrieve related records at run time.

#### dataTypeMappings

- **Type:** [FlowDataTypeMapping[]](#flowdatatypemapping-type)
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** An array of data type mappings for input and output values that have the generic sObject data type.

#### doesRequireRecordChangedToMeetCriteria

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** If set to `true`, conditions evaluate to `true` only if the record didn’t meet the required conditions before the triggering update but now meets the conditions after the update.

#### entryType

- **Type:** FlowEntryType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** Specifies when a unified individual can join a flow. Valid values are:

- `AfterCompletion`—Unified individuals can join the flow only after they complete all previous flow runs of the same flow definition.
- `Always`—Unified individuals can always join the flow.
- Never—Unified individuals can never reenter the flow. This value is available in API version 63.0 and later.

#### eventName

- **Type:** string
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** The name of the automation event that triggers the automation event-triggered flow. Valid values are:

- `trgrOnSmsSubscription`
- `trgrOnEmailSubscription`
- `trgrOnOrderPlacement`
- The API name of a form
- The API name of an external service

#### eventType

- **Type:** [InvocableActionType (enumeration of type string)](#invocableactiontype-type)
- **Required:** No
- **Description:** The type of the automation event that triggers the automation event-triggered flow.
- **Possible values:**
  - **exploreConversation** — Available in API version 61.0 and later.
  - **externalEvent**
  - **processWebStoreUserRgstr**
  - **trgrOnB2cCartAbandoned**
  - **trgrOnCustomEvent** — Available in API version 64.0 and later.
  - **trgrOnEmailBounceEngagement**
  - **trgrOnEmailLinkClickEngagement**
  - **trgrOnEmailOpenEngagement**
  - **trgrOnEmailSubscription**
  - **trgrOnFormSubmission**
  - **trgrOnOrderPlacement**
  - **trgrOnPostOrdMktCmpnEngagement**
  - **trgrOnReferralEventSubmission** — Available in API version 65.0 and later.
  - **trgrOnSmsDeliveryFailureEngagement**
  - **trgrOnSmsLinkClickEngagement**
  - **trgrOnSmsResponseEngagement**
  - **trgrOnSmsSubscription**
  - **trgOnVoucherStsChgOtbdEngmt** — Available in API version 65.0 and later.
  - **trgrOnWebCartAbandoned**
  - **trgrOnWhatsAppDeliveredEngagement**
  - **trgrOnWhatsAppDlvrFailureEngmt**
  - **trgrOnWhatsAppLinkClickEngmt**
  - **trgrOnWhatsAppReadEngagement**
  - **trgrOnWhatsAppResponseEngmt**
  - **trgrOnWhatsAppSubscription**

#### fanOutAction

- **Type:** [FlowActionCall](#flowactioncall-type)
- **Required:** No
- **Description:** The invocable action in the Start element of a broadcast flow. This field is available in 66.0 and later.

#### filterFormula

- **Type:** string
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** A formula that’s used to filter what records execute the flow during a save. Available only in record-triggered flows.

#### filterLogic

- **Type:** string
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** The filter logic that’s applied to the filter condition requirements. To require all conditions, use ` AND`. To require any conditions, use `OR`. For custom condition logic, enter the entire logic string, for example `1 AND 2 OR (3 AND 4)`.

#### filters

- **Type:** [FlowRecordFilter[]](#flowrecordfilter-type)
- **Required:** No
- **Description:** An array of filters to apply when retrieving records from the database. For example, filter accounts to include only the records that haven’t been updated in the last 4 weeks.

#### flowRunAsUser

- **Type:** FlowRunAsUser (enumeration of type string)
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** Specifies who to run the flow as.
- **Possible values:**
  - **TriggeringUser** — Run the flow as the user that triggered the flow.
  - **DefaultWorkflowUser** — Run the flow as the default workflow user.

#### form

- **Type:** string
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Required only for form-triggered flows. The content key value for the form used to trigger the flow.

#### individualObjectRelatedField

- **Type:** string
- **Required:** No

#### inputs

- **Type:** [FlowStartInputParameter[]](#flowstartinputparameter-type)
- **Required:** No
- **Description:** An array of inputs to the Start element.

#### isAsync

- **Type:** boolean
- **Required:** No

#### isContactPointDedupeEnabled

- **Type:** boolean
- **Required:** No

#### listAction

- **Type:** [FlowActionCall](#flowactioncall-type)
- **Required:** No

#### maxBatchSize

- **Type:** int
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** The maximum number of interviews to execute in a single batch for a schedule-triggered flow, from `1` to `200`. Default is `200`.

#### object

- **Type:** string
- **Required:** No
- **Description:** The object whose records you want to retrieve from the database. A flow interview starts for each record that meets the filter conditions.

#### objectContainer

- **Type:** string
- **Required:** No

#### platformDataType

- **Type:** string
- **Required:** No

#### prioritizedContactPointsList

- **Type:** string
- **Required:** No
- **Description:** A comma-separated list of channels used to choose the individual in the segment-triggered flow. The flow ranks these channels to select an individual. Valid values are: `Email`, `Phone`.

If the flow finds contact points for both, it uses the higher-ranked channel. For example, if the list is `Phone`, `Email` and both exist, the flow selects the individual associated with the phone. This field is available in 66.0 and later.

#### publishSegment

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** Indicates whether to republish the segment and update segment membership before the flow runs or on the segment’s Data Cloud publish schedule. When the value is `true`, the segment is immediately republished before the flow runs, and ignores the segment's publish schedule. When the value is `false`, the segment is republished on the segment's Data Cloud publish schedule, but the segment isn't republished if the schedule is set to `Do not refresh`.

The default value is `false`.

#### recordTriggerType

- **Type:** RecordTriggerType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Specifies what type of record changes can start the flow.

Available only when `triggerType` is `RecordBeforeSave` or `DataCloudDataChange`.
- **Possible values:**
  - **Create** — When a record is created.
  - **Update** — When a record is updated.
  - **CreateAndUpdate** — When a record is created and updated.
  - **Delete** — When a record is deleted. This value is available in API version 50.0 and later.
  - **None** — For flows that aren’t record-triggered flows. This value is available in API version 55.0 and later.

#### reentryMode

- **Type:** FlowReentryMode (enumeration of type string)
- **Required:** No

#### relatedRecordObject

- **Type:** string
- **Required:** No

#### relatedRecordPrimaryField

- **Type:** string
- **Required:** No

#### relatedRecordReferenceField

- **Type:** string
- **Required:** No

#### schedule

- **Type:** [FlowSchedule](#flowschedule-type)
- **Required:** No
- **Description:** Required when `triggerType` is `Scheduled`. Specifies when and how frequently the flow runs.

#### scheduledPaths

- **Type:** [FlowScheduledPath[]](#flowscheduledpath-type)
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** Specifies the flow’s scheduled paths.

#### segment

- **Type:** string
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** The segment used to trigger the flow.

#### sendMsgToOneContactPtPerIndv

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a segment-triggered flow sends a message to only one contact per individual (`true`) or multiple contacts (`false`). The default value is (`false`). If `activationTemplate` is set, this field must be `true`. This field is available in 66.0 and later.

#### TimeZoneSidKey

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

#### triggeringDataGraph

- **Type:** string
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** The API name of the data graph that includes the data model object that triggers the automation event-triggered flow.

#### triggeringDataModelObjectPath

- **Type:** string
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** The Data Cloud path to the data model object that triggers the automation event-triggered flow.

#### triggers

- **Type:** [FlowObjectTrigger[]](#flowobjecttrigger-type)
- **Required:** No

#### triggerType

- **Type:** FlowTriggerType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Specifies what causes the flow to run. If you exclude this field, the flow has no trigger and starts only when a user or app launches the flow.

Available only when `processType` is `AutoLaunchedFlow` or `PromptFlow`.
- **Possible values:**
  - **Activation** — The flow starts when an activation is published. This value is available in API version 63.0 and later.
  - **AutomationEvent** — The flow starts when an automation event such as an SMS subscription occurs. This value is available in API version 62.0 and later.
  - **Capability** — When `capabilityTypes` is set, the flow starts when the capability is run. This value is available in API version 60.0 and later.
  - **DataCloudDataChange** — The flow starts when data model object (DMO) or calculated insight object (CIO) conditions are met. This value is available in API version 59.0 and later.
  - **DataGraphDataChange** — The flow starts when conditions are met in the specified data graph field. This value is available in API version 63.0 and later.
  - **EventDrivenJourney** — Reserved for internal use.
  - **ExternalSystemChange** — The flow starts when a relevant change is detected in an external system. This value is available in API version 63.0 and later.
  - **IndivRelatedRecord** — The flow starts when an object or an object with fields related to an individual is created or updated. This value is available in API version 66.0 and later.
  - **PlatformEvent** — The flow starts when a platform event message is received. This value is available in API version 49.0 and later.
  - **RecordAfterSave** — The flow starts after a record is saved. This value is available in API version 49.0 and later.
  - **RecordBeforeDelete** — Deleting a record triggers an autolaunched flow before the record is deleted from the database. This value is available in API version 50.0 and later.
  - **RecordBeforeSave** — Creating and/or updating a record triggers an autolaunched flow to make more updates to that record before it’s saved to the database. This value is available in API version 48.0 and later.
  - **Scheduled** — The flow starts at the scheduled time. This value is available in API version 47.0 and later.
  - **ScheduledJourney** — The flow starts only at the scheduled time and frequency. This value is available in API version 49.0 and later.
  - **Segment** — At the scheduled time, the flow send emails to individuals included in the chosen segment. This value is available in API version 56.0 and later.

#### versionString

- **Type:** string
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** Specifies the version of the automation event.

## FlowStartInputParameter Type

Defines an input parameter to the flow Start element. This metadata type is available in API version 62.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The unique name for the input parameter to the Start element.

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** Defines the value of the input parameter to the Start element.

## FlowStep Type

Steps function as placeholders when you’re building a flow.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

### Fields

#### connectors

- **Type:** [FlowConnector[]](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute after the step node.

## FlowSubflow Type

A subflow element references another flow, which it calls at run time. The flow that contains the subflow element is referred to as the parent flow. It’s available in API version 25.0 and later.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

### Fields

#### connector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute after the subflow.

#### flowName

- **Type:** string
- **Required:** No
- **Description:** References the flow to call at runtime. The value must be an API name of a flow and it can’t contain an appended hyphen and version number.

#### inputAssignments

- **Type:** [FlowSubflowInputAssignment[]](#flowsubflowinputassignment-type)
- **Required:** No
- **Description:** An array of input variable assignments that are set at the start of the flow.

#### outputAssignments

- **Type:** [FlowSubflowOutputAssignment[]](#flowsubflowoutputassignment-type)
- **Required:** No
- **Description:** An array of output variable assignments that are set at the end of the flow.

#### storeOutputAutomatically

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** Indicates whether the subflow’s output parameters are automatically available in the flow without creating any variables. When the value is `true`, you can reference an output parameter by specifying the API name of the subflow in the flow. When the value is `false`, create variables manually to store output values from the subflow. The default value is `false`.

## FlowSubflowInputAssignment Type

Assigns an element or value from the parent flow to a variable in the referenced flow. Input assignments occur when the subflow calls the referenced flow. It’s available in API version 25.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Unique name for the variable in the referenced flow.

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** Defines the value to assign to the variable.

## FlowSubflowOutputAssignment Type

Assigns the value of a variable from the referenced flow to a variable in the parent flow. Output assignments occur when the referenced flow is finished running. It’s available in API version 25.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### assignToReference

- **Type:** string
- **Required:** No
- **Description:** Unique name for the variable in the parent flow.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Unique name for the variable in the referenced flow.

## FlowTextTemplate Type

Defines a text template that can be used throughout the flow.

### Parent Type

This type extends [FlowElement](#flowelement-type) and inherits its fields.

### Fields

#### isViewedAsPlainText

- **Type:** boolean
- **Required:** No
- **Description:** If set to `true`, the flow resource remembers the View as Plain Text setting used for the text template after the flow resource is saved. If set to `false`, the flow resource uses the View as Rich Text setting.

The default value is `false`.

#### text

- **Type:** string
- **Required:** Yes
- **Description:** Actual text of the template. Supports merge fields.

## FlowTransform Type

Defines a node that can dynamically transform the value of source data to target data in the flow. This metadata type is available in API version 59.0 and later.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

### Fields

#### apexClass

- **Type:** string
- **Required:** No
- **Description:** The Apex class of the target data after transformation if its data type is `Apex`.

#### connector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute after this data transformation.

#### dataType

- **Type:** FlowDataType (enumeration of type string)
- **Required:** No
- **Description:** Required. Specifies the data type of the transformed data. In Flow Builder, it corresponds to the target data in the Transform element. Valid types are:
- **Possible values:**
  - **Apex**
  - **Boolean** — This value is available in API version 62.0.
  - **Currency** — This value is available in API version 62.0.
  - **Date** — This value is available in API version 62.0.
  - **DateTime** — This value is available in API version 62.0.
  - **Number** — This value is available in API version 62.0.
  - **String** — This value is available in API version 62.0.
  - **sObject** — This value corresponds to a record variable.
  - **Time**

#### isCollection

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the variable is a collection of values. The default value is `false`.

#### objectType

- **Type:** string
- **Required:** No
- **Description:** Object type of this variable resource if its data type is `sObject`.

#### scale

- **Type:** int
- **Required:** No
- **Description:** Controls the number of digits to the right of the decimal point up to 17 places. If you leave this field blank or set it to zero, only whole numbers appear when your flow runs.

Corresponds to the Decimal Places field in Flow Builder.

#### schemaUri

- **Type:** string
- **Required:** No

#### storeOutputAutomatically

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for future use.

#### transformValues

- **Type:** [FlowTransformValue[]](#flowtransformvalue-type)
- **Required:** No
- **Description:** An array of values for data transformation

## FlowTransformValue Type

Defines the values for transforming specific data in the flow. This metadata type is available in API version 59.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### transformValueActions

- **Type:** [FlowTransformValueAction[]](#flowtransformvalueaction-type)
- **Required:** No
- **Description:** An array of actions for data transformation

#### transformValueDescription

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

#### transformValueLabel

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

#### transformValueName

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

## FlowTransformValueAction Type

Defines the data and actions to transform in the flow. This metadata type is available in API version 59.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### actionName

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

#### actionType

- **Type:** [InvocableActionType (enumeration of type string)](#invocableactiontype-type)
- **Required:** No
- **Description:** Reserved for future use.

#### actionVersionString

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

#### assignToReference

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

#### inputParameters

- **Type:** [FlowTransformValueActionInputParameter[]](#flowtransformvalueactioninputparameter-type)
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** An array of input parameters for data transformation.

#### name

- **Type:** string
- **Required:** No

#### outputFieldApiName

- **Type:** string
- **Required:** No
- **Description:** The API name of the field for transformed data in a data transformation mapping. In Flow Builder, it corresponds to the target data field in the Transform element.

#### transformType

- **Type:** FlowTransformValueActionType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of transformation from source data to target data. Valid types are:
- **Possible values:**
  - **Count** — Calculates the number of items in a source collection.
  - **GetItemByIndex** — Reserved for future use.
  - **InnerJoin** — Joins selected data from two source collections that are stored in a target collection in a flow. This value is available in API version 63.0 and later. See `complexValueType` on [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type). `InnerJoin` isn't a valid value for [FlowInlineTransform](#flowinlinetransform-type).
  - **InvocableAction** — Reserved for future use.
  - **Map** — Specifies a mapping between the datasets in flows. In Flow Builder, it corresponds to the mapping between source data fields and target data fields.
  - **Sum** — Adds the numeric values of a field on each item in a collection.

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** Defines the value of the transformed data. In Flow Builder, the value of this field corresponds to the result of the target data field in the Transform element.

## FlowTransformValueActionInputParameter Type

Defines the input parameters of the source data for data transformation. This metadata type is available in API version 60.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### name

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** A key that specifies the configuration of input parameters for this data transformation when `transformType` is set to `Sum` or `Count`.
- **Possible values:**
  - **aggregationField** — The field on each item in a source collection that’s used to calculate the transformed value.
  - **aggregationValues** — The source collection that’s used to calculate the transformed value.

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** Defines the value of the specified key in `name`.

## FlowValueMappingType Type

Defines the specific data transformation type that converts the value of a source action output parameter in `valueMappingKey` before assigning the result to the target output parameter in `valueMappingTarget`.

## FlowVariable Type

With variables, creates updatable values to use in the flow.

### Parent Type

This type extends [FlowElement](#flowelement-type) and inherits its fields.

### Fields

#### apexClass

- **Type:** string
- **Required:** No
- **Introduced:** API version 46.0
- **Description:** The Apex class of this variable if its data type is `Apex`.

#### dataType

- **Type:** FlowDataType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Valid types are:
- **Possible values:**
  - **Apex** — This value is available in API version 46.0 and later.
  - **Boolean**
  - **Currency**
  - **Date**
  - **DateTime** — This value is available in API version 30.0 and later.
  - **Number**
  - **Multipicklist** — This value is available in API version 34.0 and later.
  - **Picklist** — This value is available in API version 34.0 and later.
  - **String**
  - **sObject** — This value corresponds to a record variable.
  - **Time**

#### isCollection

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 30.0
- **Description:** Indicates whether the variable is a collection of values. In API version 32.0 and later, a collection variable can be of any data type.

The default value is `False`.

#### isInput

- **Type:** boolean (enumeration of type string)
- **Required:** No
- **Introduced:** API version 25.0
- **Description:** Indicates whether the variable can be set at the start of the flow using URL parameters, Visualforce controllers, or subflow inputs. Default value:

Disabling input or output access for an existing variable can break the functionality of applications and pages that call the flow and access the variable. For example, you can access variables from URL parameters, processes, and other flows.
- **Possible values:**
  - **False** — for a variable created in API version 25.0 and later or in the Flow Builder in Summer ’12 and later.
  - **True** — for a variable created in API version 24.0 or in Flow Builder in Spring ’12 and earlier.

#### isOutput

- **Type:** boolean (enumeration of type string)
- **Required:** No
- **Introduced:** API version 25.0
- **Description:** Indicates whether the variable’s value can be accessed from Visualforce controllers and other flows. Default value:

Disabling input or output access for an existing variable can break the functionality of applications and pages that call the flow and access the variable. For example, you can access variables from URL parameters, processes, and other flows.
- **Possible values:**
  - **False** — for a variable created in API version 25.0 and later or in the Flow Builder in Summer ’12 and later.
  - **True** — for a variable created in API version 24.0 or in Flow Builder in Spring ’12 and earlier.

#### objectType

- **Type:** string
- **Required:** No
- **Description:** Object type of this variable if its data type is `sObject`.

#### scale

- **Type:** int
- **Required:** No
- **Description:** Controls the number of digits to the right of the decimal point up to 17 places. If you leave this field blank or set it to zero, only whole numbers appear when your flow runs.

Corresponds to the Decimal Places field in Flow Builder.

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** Default value of this variable.

Default values aren’t supported if the variable’s data type is `Picklist` or `Multipicklist`.

## FlowVisibilityRule Type

Visibility rules render a flow screen component when visibility rule conditions are met. Hides a flow screen component when visibility rule conditions aren’t met. This metadata type is available in API version 47.0 and later.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Fields

#### conditionLogic

- **Type:** string
- **Required:** No
- **Description:** Specifies logic for the conditions. Value can be:

- `and`—Evaluates to `true` only if all its conditions evaluate to true.
- `or`—Evaluates to `true` if any of its conditions evaluate to true.
- Advanced logic like `1 AND (2 OR 3)`—Evaluates to `true` if the first condition is `true` and either the second or third condition is `true`.
When you use advanced logic, the string must consist of 1,000 or fewer characters.

#### conditions

- **Type:** [FlowCondition[]](#flowcondition-type)
- **Required:** No
- **Description:** An array of conditions that must be true for the flow to wait for this event.

## FlowWait Type

Waits for one or more defined events to occur.

### Parent Type

This type extends [FlowNode](#flownode-type) and inherits its fields.

### Version

Introduced in API version 32.0.

### Fields

#### defaultConnector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute if the conditions are false for every event in the Wait element.

#### defaultConnectorLabel

- **Type:** string
- **Required:** Yes
- **Description:** Label for the default connector.

#### faultConnector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute if the attempt to wait results in an error. If any of the wait events fail, the flow takes the fault connector.

#### timeZoneId

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

#### waitEvents

- **Type:** [FlowWaitEvent[]](#flowwaitevent-type)
- **Required:** No
- **Description:** An array of events that the Wait element is waiting for.

If the conditions for every event evaluate to `false`, the `defaultConnector` is used.

## FlowWaitEvent Type

An event that a FlowWait element is waiting for.

### Parent Type

This type extends [FlowElement](#flowelement-type) and inherits its fields.

### Version

Introduced in API version 32.0.

### Fields

#### associatedElement

- **Type:** string
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** The API name of the event that resumes the flow.

#### automationEventName

- **Type:** string
- **Required:** No
- **Description:** Name of the automation event that the Wait element is waiting for.

#### automationEventType

- **Type:** [InvocableActionType (enumeration of type string)](#invocableactiontype-type)
- **Required:** No
- **Description:** The type of the automation event that triggers the Wait element is waiting for.
- **Possible values:**
  - **exploreConversation** — This value is available in API version 61.0 and later.
  - **trgrOnCustomEvent** — This value is available in API version 64.0 and later.
  - **trgrOnSmsSubscription**
  - **trgrOnEmailSubscription**
  - **trgrOnOrderPlacement**
  - **trgrOnFormSubmission**

#### conditionLogic

- **Type:** string
- **Required:** No
- **Description:** Specifies logic for the conditions. Value can be:

- `and`—Evaluates to `true` only if all its conditions evaluate to `true`
- `or`—Evaluates to `true` if any of its conditions evaluate to `true`
- Advanced logic like `1 AND (2 OR 3)`—Evaluates to `true` if the first condition is `true` and either the second or third condition is `true`
  When you use advanced logic, the string must consist of 1,000 or fewer characters.

#### conditions

- **Type:** [FlowCondition[]](#flowcondition-type)
- **Required:** No
- **Description:** An array of conditions that must be `true` for the flow to wait for this event.

#### connector

- **Type:** [FlowConnector](#flowconnector-type)
- **Required:** No
- **Description:** Specifies which node to execute if this event is the first event that occurs.

#### eventType

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Required. The event’s type. The type determines which input parameters are available to define this event.
- **Possible values:**
  - **AlarmEvent** — This event is an alarm based off an absolute date/time value.
  - **DateRefAlarmEvent** — This event is an alarm based off a date/time field on a record.

#### extendUntil

- **Type:** Time
- **Required:** No
- **Description:** Reserved for future use.

#### filterLogic

- **Type:** string
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** The filter logic that’s applied to the filter condition requirements. To require all conditions, use AND. To require any conditions, use OR. For custom condition logic, enter the entire logic string, for example 1 AND 2 OR (3 AND 4).

#### filters

- **Type:** [FlowRecordFilter[]](#flowrecordfilter-type)
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** An array of filters to apply when retrieving records from the database. For example, filter accounts to include only the records that haven’t been updated in the last 4 weeks.

#### inputParameters

- **Type:** [FlowWaitEventInputParameter[]](#flowwaiteventinputparameter-type)
- **Required:** No
- **Description:** An array of the event’s input parameters. The parameter values are set by using values from the flow.

#### interactionType

- **Type:** FlowWaitInteractionType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Specifies what type of event can resume the flow.
- **Possible values:**
  - **RcsResponse** — An RCS response event. This value is available in API version 67.0 and later.
  - **SmsResponse** — An SMS response event
  - **WhatsappResponse** — A WhatsApp response event

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label for the wait event.

#### maxBatchSize

- **Type:** int
- **Required:** No

#### object

- **Type:** string
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** The object that contains the event you want to use to resume the flow.

#### offset

- **Type:** int
- **Required:** No
- **Description:** Reserved for future use.

#### offsetUnit

- **Type:** FlowScheduledPathOffsetUnit (enumeration of type string)
- **Required:** No
- **Description:** Reserved for future use.

#### outputParameters

- **Type:** [FlowWaitEventOutputParameter[]](#flowwaiteventoutputparameter-type)
- **Required:** No
- **Description:** An array of the event’s output parameters. The parameter values are assigned from the event to variables in the flow.

#### recordTriggerType

- **Type:** RecordTriggerType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** Specifies what type of record changes can resume the flow.
- **Possible values:**
  - **Create** — When a related record is created
  - **Update** — When a related record is updated
  - **CreateAndUpdate** — When a related record is created and updated

#### resumeDate

- **Type:** date
- **Required:** No

#### resumeDateReference

- **Type:** string
- **Required:** No

#### resumeTime

- **Type:** xsd:time
- **Required:** No

## FlowWaitEventInputParameter Type

An input parameter for FlowWaitEvent. The parameter’s value is set by using values from the flow.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Version

Introduced in API version 32.0.

### Fields

#### name

- **Type:** string
- **Required:** No
- **Description:** Unique name for the input parameter.

#### value

- **Type:** [FlowElementReferenceOrValue](#flowelementreferenceorvalue-type)
- **Required:** No
- **Description:** Defines the value of the input parameter.

## FlowWaitEventOutputParameter Type

An output parameter for FlowWaitEvent. The parameter’s value is assigned to a variable in the flow so that it can be referenced in another part of the flow.

### Parent Type

This type extends [FlowBaseElement](#flowbaseelement-type) and inherits its fields.

### Version

Introduced in API version 32.0.

### Fields

#### assignToReference

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the variable to which you want to assign the output parameter value.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Unique name for the output parameter.

## InvocableActionType Type

The valid values in the required `actionType` on [FlowActionCall](#flowactioncall-type).

## Declarative Metadata Sample Definition

Here’s a sample XML definition of a flow.

```
<?xml version="1.0" encoding="UTF-8"?>
<Flow xmlns="http://soap.sforce.com/2006/04/metadata">
    <actionCalls>
        <name>Get_Info</name>
        <label>Get Info</label>
        <locationX>380</locationX>
        <locationY>242</locationY>
        <actionName>GetFirstFromCollection</actionName>
        <actionType>apex</actionType>
        <connector>
            <targetReference>Update_If_Existing</targetReference>
        </connector>
        <dataTypeMappings>
            <typeName>T__inputCollection</typeName>
            <typeValue>Account</typeValue>
        </dataTypeMappings>
        <dataTypeMappings>
            <typeName>U__outputMember</typeName>
            <typeValue>Account</typeValue>
        </dataTypeMappings>
        <flowTransactionModel>CurrentTransaction</flowTransactionModel>
        <inputParameters>
            <name>inputCollection</name>
            <value>
                <elementReference>accts.accounts</elementReference>
            </value>
        </inputParameters>
        <nameSegment>GetFirstFromCollection</nameSegment>
        <storeOutputAutomatically>true</storeOutputAutomatically>
        <versionSegment>1</versionSegment>
    </actionCalls>
    <actionCalls>
        <name>Post_to_Contact_s_Feed</name>
        <label>Post to Contact&apos;s Feed</label>
        <locationX>50</locationX>
        <locationY>890</locationY>
        <actionName>chatterPost</actionName>
        <actionType>chatterPost</actionType>
        <connector>
            <targetReference>Confirm</targetReference>
        </connector>
        <flowTransactionModel>CurrentTransaction</flowTransactionModel>
        <inputParameters>
            <name>text</name>
            <value>
                <elementReference>chatterMessage</elementReference>
            </value>
        </inputParameters>
        <inputParameters>
            <name>subjectNameOrId</name>
            <value>
                <elementReference>contact.Id</elementReference>
            </value>
        </inputParameters>
        <nameSegment>chatterPost</nameSegment>
        <storeOutputAutomatically>true</storeOutputAutomatically>
        <versionSegment>1</versionSegment>
    </actionCalls>
    <apiVersion>49.0</apiVersion>
    <assignments>
        <name>Set_Contact_ID</name>
        <label>Set Contact ID</label>
        <locationX>50</locationX>
        <locationY>674</locationY>
        <assignmentItems>
            <assignToReference>contact.Id</assignToReference>
            <operator>Assign</operator>
            <value>
                <elementReference>existingId</elementReference>
            </value>
        </assignmentItems>
        <connector>
            <targetReference>Update_Contact</targetReference>
        </connector>
    </assignments>
    <decisions>
        <name>Update_If_Existing</name>
        <label>Update If Existing?</label>
        <locationX>380</locationX>
        <locationY>350</locationY>
        <defaultConnector>
            <isGoTo>true</isGoTo>
            <targetReference>Create_Contact</targetReference>
        </defaultConnector>
        <defaultConnectorLabel>No</defaultConnectorLabel>
        <rules>
            <name>Update_Yes</name>
            <conditionLogic>and</conditionLogic>
            <conditions>
                <leftValueReference>updateExisting</leftValueReference>
                <operator>EqualTo</operator>
                <rightValue>
                    <booleanValue>true</booleanValue>
                </rightValue>
            </conditions>
            <connector>
                <targetReference>Find_a_Match</targetReference>
            </connector>
            <label>Yes</label>
        </rules>
    </decisions>
    <decisions>
        <name>Update_or_Create</name>
        <label>Update or Create?</label>
        <locationX>182</locationX>
        <locationY>566</locationY>
        <defaultConnector>
            <targetReference>Create_Contact</targetReference>
        </defaultConnector>
        <defaultConnectorLabel>Create New</defaultConnectorLabel>
        <rules>
            <name>Update_Existing</name>
            <conditionLogic>and</conditionLogic>
            <conditions>
                <leftValueReference>existingId</leftValueReference>
                <operator>IsNull</operator>
                <rightValue>
                    <booleanValue>false</booleanValue>
                </rightValue>
            </conditions>
            <connector>
                <targetReference>Set_Contact_ID</targetReference>
            </connector>
            <label>Update Existing</label>
        </rules>
    </decisions>
    <dynamicChoiceSets>
        <name>accounts</name>
        <dataType>String</dataType>
        <displayField>Name</displayField>
        <object>Account</object>
        <outputAssignments>
            <assignToReference>contact.AccountId</assignToReference>
            <field>Id</field>
        </outputAssignments>
        <valueField>Id</valueField>
    </dynamicChoiceSets>
    <environments>Default</environments>
    <formulas>
        <name>created_or_updated</name>
        <dataType>String</dataType>
        <expression>IF({!Create_Contact}, &quot;created&quot;, &quot;updated&quot;)</expression>
    </formulas>
    <interviewLabel>New Contact {!$Flow.CurrentDateTime}</interviewLabel>
    <isAdditionalPermissionRequiredToRun>true</isAdditionalPermissionRequiredToRun>
    <isTemplate>true</isTemplate>
    <label>New Contact</label>
    <processMetadataValues>
        <name>BuilderType</name>
        <value>
            <stringValue>LightningFlowBuilder</stringValue>
        </value>
    </processMetadataValues>
    <processMetadataValues>
        <name>CanvasMode</name>
        <value>
            <stringValue>AUTO_LAYOUT_CANVAS</stringValue>
        </value>
    </processMetadataValues>
    <processMetadataValues>
        <name>OriginBuilderType</name>
        <value>
            <stringValue>LightningFlowBuilder</stringValue>
        </value>
    </processMetadataValues>
    <processType>Flow</processType>
    <recordCreates>
        <name>Create_Contact</name>
        <label>Create Contact</label>
        <locationX>314</locationX>
        <locationY>674</locationY>
        <connector>
            <isGoTo>true</isGoTo>
            <targetReference>Post_to_Contact_s_Feed</targetReference>
        </connector>
        <inputReference>contact</inputReference>
    </recordCreates>
    <recordLookups>
        <name>Find_a_Match</name>
        <label>Find a Match</label>
        <locationX>182</locationX>
        <locationY>458</locationY>
        <assignNullValuesIfNoRecordsFound>true</assignNullValuesIfNoRecordsFound>
        <connector>
            <targetReference>Update_or_Create</targetReference>
        </connector>
        <filterLogic>and</filterLogic>
        <filters>
            <field>FirstName</field>
            <operator>EqualTo</operator>
            <value>
                <elementReference>contact.FirstName</elementReference>
            </value>
        </filters>
        <filters>
            <field>LastName</field>
            <operator>EqualTo</operator>
            <value>
                <elementReference>contact.LastName</elementReference>
            </value>
        </filters>
        <object>Contact</object>
        <outputAssignments>
            <assignToReference>existingId</assignToReference>
            <field>Id</field>
        </outputAssignments>
    </recordLookups>
    <recordUpdates>
        <name>Update_Contact</name>
        <label>Update Contact</label>
        <locationX>50</locationX>
        <locationY>782</locationY>
        <connector>
            <targetReference>Post_to_Contact_s_Feed</targetReference>
        </connector>
        <inputReference>contact</inputReference>
    </recordUpdates>
    <screens>
        <name>Confirm</name>
        <label>Confirm</label>
        <locationX>50</locationX>
        <locationY>998</locationY>
        <allowBack>false</allowBack>
        <allowFinish>true</allowFinish>
        <allowPause>true</allowPause>
        <fields>
            <name>confirmation_message</name>
            <fieldText>Thanks! &lt;a href=&quot;/{!contact.Id}&quot;&gt;The contact&lt;/a&gt; was {!created_or_updated}.</fieldText>
            <fieldType>DisplayText</fieldType>
        </fields>
        <showFooter>true</showFooter>
        <showHeader>true</showHeader>
    </screens>
    <screens>
        <name>Contact_Info</name>
        <label>Contact Info</label>
        <locationX>380</locationX>
        <locationY>134</locationY>
        <allowBack>true</allowBack>
        <allowFinish>true</allowFinish>
        <allowPause>true</allowPause>
        <connector>
            <targetReference>Get_Info</targetReference>
        </connector>
        <fields>
            <name>contactName</name>
            <extensionName>flowruntime:name</extensionName>
            <fieldType>ComponentInstance</fieldType>
            <inputsOnNextNavToAssocScrn>UseStoredValues</inputsOnNextNavToAssocScrn>
            <isRequired>true</isRequired>
            <outputParameters>
                <assignToReference>contact.FirstName</assignToReference>
                <name>firstName</name>
            </outputParameters>
            <outputParameters>
                <assignToReference>contact.LastName</assignToReference>
                <name>lastName</name>
            </outputParameters>
        </fields>
        <fields>
            <name>Account</name>
            <choiceReferences>accounts</choiceReferences>
            <dataType>String</dataType>
            <fieldText>Account</fieldText>
            <fieldType>DropdownBox</fieldType>
            <isRequired>true</isRequired>
        </fields>
        <fields>
            <name>update_toggle</name>
            <extensionName>flowruntime:toggle</extensionName>
            <fieldType>ComponentInstance</fieldType>
            <inputParameters>
                <name>label</name>
                <value>
                    <stringValue>If this contact already exists, update the existing record.</stringValue>
                </value>
            </inputParameters>
            <inputParameters>
                <name>messageToggleActive</name>
                <value>
                    <stringValue>Update existing</stringValue>
                </value>
            </inputParameters>
            <inputParameters>
                <name>messageToggleInactive</name>
                <value>
                    <stringValue>Create other contact</stringValue>
                </value>
            </inputParameters>
            <inputsOnNextNavToAssocScrn>UseStoredValues</inputsOnNextNavToAssocScrn>
            <isRequired>true</isRequired>
            <outputParameters>
                <assignToReference>updateExisting</assignToReference>
                <name>value</name>
            </outputParameters>
        </fields>
        <showFooter>true</showFooter>
        <showHeader>true</showHeader>
    </screens>
    <start>
        <locationX>254</locationX>
        <locationY>0</locationY>
        <connector>
            <targetReference>Contact_Info</targetReference>
        </connector>
    </start>
    <status>Draft</status>
    <textTemplates>
        <name>chatterMessage</name>
        <isViewedAsPlainText>false</isViewedAsPlainText>
        <text>The contact was {!created_or_updated}.</text>
    </textTemplates>
    <variables>
        <name>accts</name>
        <apexClass>ComplexObjectExample</apexClass>
        <dataType>Apex</dataType>
        <isCollection>false</isCollection>
        <isInput>false</isInput>
        <isOutput>false</isOutput>
    </variables>
    <variables>
        <name>contact</name>
        <dataType>SObject</dataType>
        <isCollection>false</isCollection>
        <isInput>false</isInput>
        <isOutput>false</isOutput>
        <objectType>Contact</objectType>
    </variables>
    <variables>
        <name>existingId</name>
        <dataType>String</dataType>
        <isCollection>false</isCollection>
        <isInput>false</isInput>
        <isOutput>false</isOutput>
    </variables>
    <variables>
        <name>updateExisting</name>
        <dataType>Boolean</dataType>
        <isCollection>false</isCollection>
        <isInput>false</isInput>
        <isOutput>false</isOutput>
    </variables>
</Flow>
```

Sample XML definition with a subflow element.

```
<?xml version="1.0" encoding="UTF-8"?>
<Flow xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>65.0</apiVersion>
    <areMetricsLoggedToDataCloud>false</areMetricsLoggedToDataCloud>
    <assignments>
        <name>Assign_Value</name>
        <label>Assign Value</label>
        <locationX>0</locationX>
        <locationY>0</locationY>
        <assignmentItems>
            <assignToReference>Counter_Value</assignToReference>
            <operator>Assign</operator>
        </assignmentItems>
    </assignments>
    <customProperties>
        <name>ScreenProgressIndicator</name>
        <value>
            <stringValue>{&quot;location&quot;:&quot;top&quot;,&quot;type&quot;:&quot;simple&quot;}</stringValue>
        </value>
    </customProperties>
    <environments>Default</environments>
    <interviewLabel>Sample Definition Screen 1 {!$Flow.CurrentDateTime}</interviewLabel>
    <label>Sample Definition Screen 1</label>
    <processMetadataValues>
        <name>BuilderType</name>
        <value>
            <stringValue>LightningFlowBuilder</stringValue>
        </value>
    </processMetadataValues>
    <processMetadataValues>
        <name>CanvasMode</name>
        <value>
            <stringValue>AUTO_LAYOUT_CANVAS</stringValue>
        </value>
    </processMetadataValues>
    <processMetadataValues>
        <name>OriginBuilderType</name>
        <value>
            <stringValue>LightningFlowBuilder</stringValue>
        </value>
    </processMetadataValues>
    <processType>Flow</processType>
    <start>
        <locationX>0</locationX>
        <locationY>0</locationY>
        <connector>
            <targetReference>Call_My_Subflow</targetReference>
        </connector>
    </start>
    <status>Draft</status>
    <subflows>
        <name>Call_My_Subflow</name>
        <label>Call My Subflow</label>
        <locationX>0</locationX>
        <locationY>0</locationY>
        <connector>
            <targetReference>Assign_Value</targetReference>
        </connector>
        <flowName>Sample_Definition_Autolaunched</flowName>
        <inputAssignments>
            <name>Counter</name>
        </inputAssignments>
        <inputAssignments>
            <name>Counter_Value2</name>
        </inputAssignments>
    </subflows>
    <variables>
        <name>Counter_Value</name>
        <dataType>Number</dataType>
        <isCollection>false</isCollection>
        <isInput>true</isInput>
        <isOutput>true</isOutput>
        <scale>0</scale>
        <value>
            <numberValue>1.0</numberValue>
        </value>
    </variables>
</Flow>
```

Sample XML definition of an autolaunched flow with a loop.

```
<?xml version="1.0" encoding="UTF-8"?>
<Flow xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>65.0</apiVersion>
    <areMetricsLoggedToDataCloud>false</areMetricsLoggedToDataCloud>
    <assignments>
        <name>Assign_Counter</name>
        <label>Assign Counter</label>
        <locationX>0</locationX>
        <locationY>0</locationY>
        <assignmentItems>
            <assignToReference>Counter</assignToReference>
            <operator>Add</operator>
            <value>
                <numberValue>1.0</numberValue>
            </value>
        </assignmentItems>
        <assignmentItems>
            <assignToReference>Loop_Accounts.NumberOfEmployees</assignToReference>
            <operator>Add</operator>
            <value>
                <elementReference>Counter</elementReference>
            </value>
        </assignmentItems>
        <connector>
            <targetReference>Loop_Accounts</targetReference>
        </connector>
    </assignments>
    <environments>Default</environments>
    <interviewLabel>Sample Definition Autolaunched {!$Flow.CurrentDateTime}</interviewLabel>
    <label>Sample Definition Autolaunched</label>
    <loops>
        <name>Loop_Accounts</name>
        <label>Loop Accounts</label>
        <locationX>0</locationX>
        <locationY>0</locationY>
        <collectionReference>Get_Accounts</collectionReference>
        <iterationOrder>Asc</iterationOrder>
        <nextValueConnector>
            <targetReference>Assign_Counter</targetReference>
        </nextValueConnector>
    </loops>
    <processMetadataValues>
        <name>BuilderType</name>
        <value>
            <stringValue>LightningFlowBuilder</stringValue>
        </value>
    </processMetadataValues>
    <processMetadataValues>
        <name>CanvasMode</name>
        <value>
            <stringValue>AUTO_LAYOUT_CANVAS</stringValue>
        </value>
    </processMetadataValues>
    <processMetadataValues>
        <name>OriginBuilderType</name>
        <value>
            <stringValue>LightningFlowBuilder</stringValue>
        </value>
    </processMetadataValues>
    <processType>AutoLaunchedFlow</processType>
    <recordLookups>
        <name>Get_Accounts</name>
        <label>Get Accounts</label>
        <locationX>0</locationX>
        <locationY>0</locationY>
        <assignNullValuesIfNoRecordsFound>false</assignNullValuesIfNoRecordsFound>
        <connector>
            <targetReference>Loop_Accounts</targetReference>
        </connector>
        <getFirstRecordOnly>false</getFirstRecordOnly>
        <limit>
            <numberValue>10.0</numberValue>
        </limit>
        <object>Account</object>
        <storeOutputAutomatically>true</storeOutputAutomatically>
    </recordLookups>
    <runInMode>SystemModeWithoutSharing</runInMode>
    <start>
        <locationX>0</locationX>
        <locationY>0</locationY>
        <connector>
            <targetReference>Get_Accounts</targetReference>
        </connector>
    </start>
    <status>Draft</status>
    <variables>
        <name>AccountCollection</name>
        <dataType>SObject</dataType>
        <isCollection>true</isCollection>
        <isInput>false</isInput>
        <isOutput>false</isOutput>
        <objectType>Account</objectType>
    </variables>
    <variables>
        <name>Counter</name>
        <dataType>Number</dataType>
        <isCollection>false</isCollection>
        <isInput>false</isInput>
        <isOutput>false</isOutput>
        <scale>0</scale>
    </variables>
</Flow>
```

## Upgrade Flow Files to API Version 44.0 or Later

In API version 43.0 and earlier, the Flow object’s fullName field included the flow’s version number. Starting in API version 44, the field no longer includes the version number. Before you deploy using API version 44.0 via Metadata API or Salesforce CLI, make sure that:

- The `flows` directory doesn’t include any unused flow versions.
- For each active flow, the `status` field is `Active`. Any flow without a `status` value is deployed or retrieved with a `status` value of `Draft`.
- The `flowDefinitions` directory is empty.

For Metadata API only.

- The `package.xml` file is set to API version 44.0.
- For the latest version of each flow, the file name doesn’t include a version number. For example, change `myflow-3.flow` to `myflow.flow`.

For Salesforce CLI only.

- The `sfdx-project.json` file is set to `"sourceApiVersion": "44.0"`.
- For the latest version of each flow, the file name doesn’t include a version number. For example, change `myflow-1.flow-meta.xml` to `myflow.flow-meta.xml`.

As part of this upgrade, flow definitions are no longer necessary when you deploy or retrieve via Metadata API. If you deploy with flow definitions, the active version numbers in the flow definitions override the **status** fields in the flows. For example, the active version number in the flow definition is version 3, and the latest version of the flow is version 4 with the **status** field as `Active`. After you deploy your flow, the active version is version 3.

After you finished this upgrade, you can integrate with a version control system without worrying about flow file names changing. To reduce deployment issues when you push the source code into a scratch org, make sure that you don’t reuse an existing scratch org.

For more information, see [Deploy Processes and Flows as Active](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_deploy_active.htm&type=5) in *Salesforce Help*.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

