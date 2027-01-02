---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50210785516c835492d684f288ca90da6acd0c56edda8533d452cd9101ad689c
title: FlowDefinitionView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-flowdefinitionview.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowdefinitionview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6030a86dc2df6b4b46f5c010fb344a6fb00a87fd33ec8db59cea83437863b9fd
products:
  - Salesforce Platform
---
# FlowDefinitionView

Represents the description of a flow definition.

## Version

Introduced in API version 46.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### ActiveVersionId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the active flow version.

### ApiName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API name of the flow definition.

### ApiVersion

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 59.0
- **Description:** The API version of the flow definition.

### AreMetricsLoggedToDataCloud

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 63.0
- **Description:** Indicates whether this flow’s metrics are logged in Data Cloud. The default value is false.

### Builder

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** The name of the tool that created this flow. Possible values are:

- Cloud Flow Designer
- Flow Builder
- Swing Designer

This field is available in API version 47.0 and later.

### CapacityCategory

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0
- **Description:** The category that determines the usage limits of the flow. Possible values are:

- Marketing Cloud Flow

This field is available in API version 62.0 and later.
- **Possible values:**
  - **Marketing Cloud Flow** — Marketing Cloud Flow

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Flow definition information, specified by the org’s admin.

### DurableId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the flow definition.

### Environments

- **Type:** multipicklist
- **Properties:** Filter, Nillable
- **Introduced:** API version 55.0
- **Version:** This field is available in API version 55.0 to 62.0. This field is deprecated in API version 63.0 and later.
- **Description:** The environment in which the flow can run.
- **Possible values:**
  - **Default** — Default — The flow can run from a Visualforce component, Lightning page, flow action, or custom Aura component.
  - **Offline** — Offline — The flow can run only offline. Flow types that support offline flows must set this value. This value is available in API version 62.0 and later.
  - **Slack** — Slack — The flow can run in Slack and the default environment. You specify the Slack flow environment when you save the flow.

### HasAsyncAfterCommitPath

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 54.0
- **Description:** Indicates whether the scheduled path runs asynchronously after a save. The default value is false.

### InstalledPackageName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** The name of the installed package that includes this flow definition.

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 47.0
- **Description:** Indicates whether the latest version of the flow definition is the active flow version.

### IsOutOfDate

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 47.0
- **Description:** Indicates whether the active flow version is the latest version of the flow definition.

### IsOverridable

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 53.0
- **Description:** Indicates whether the flow is overridable. The default value is false.

### IsSwingFlow

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 49.0
- **Description:** Indicates whether the flow is built with Desktop Flow Designer.

### IsTemplate

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 47.0
- **Description:** Indicates whether the process or flow is a template. The default value is `false`. When installed from managed packages, subscribers can’t view or clone processes or flows because of intellectual property (IP) protection. But when those processes and flows are templates, subscribers can open them in a builder, clone them, and customize the clones.

### Label

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The label of the flow definition.

### LatestVersionId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the latest flow version, regardless of the flow’s status.

### ManageableState

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 47.0
- **Description:** Indicates the manageable state of the flow that is contained in a package.
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix associated with the flow definition.

### OverriddenById

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The flow that’s overriding the current flow. This is a relationship field.

### OverriddenFlowId

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The flow that the current flow is overriding. This is a relationship field.

### ProcessType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of the flow.

These values are reserved for future use:

This value has significant impact on validation when saving the flow and on the flow’s runtime behavior. Don’t change this value unless you understand the flow properties of the specified type.

Across flow versions, you can change the type only from `Flow` to `AutoLaunchedFlow` or vice versa. Before you change the flow type, make sure that the flow contains only the elements, resources, and functionality that the new flow type supports.
- **Possible values:**
  - **ActionableEventManagementFlow** — ActionableEventManagementFlow — A flow that triggers an actionable event orchestration process in the background and automatically executes different types of actions based on the event type. This value is available in API version 62.0 and later.
  - **ActionCadenceAutolaunchedFlow** — ActionCadenceAutolaunchedFlow — A flow that’s executed when a user completes a cadence step. This value is available in API version 56.0 and later.
  - **ActionCadenceStepFlow** — ActionCadenceStepFlow — A screen flow used as a cadence step. This value is available in API version 56.0 and later.
  - **ActivityObjectMatchingFlow** — ActivityObjectMatchingFlow — A flow that launches when Einstein Activity Capture detects and captures a new activity, such as an email. This type of flow runs in the background without user interaction. This value is available with Sync Email as Salesforce Activity in API version 64.0 and later.
  - **Appointments** — Appointments — A flow for Lightning Scheduler. This value is available in API version 44.0 and later.
  - **ApprovalWorkflow** — ApprovalWorkflow — An orchestration that’s used for an approval process. This value is available in API version 63.0 and later.
  - **AutoLaunchedFlow** — AutoLaunchedFlow — A flow that doesn’t require user interaction.
  - **CheckoutFlow** — CheckoutFlow — A flow used in Lightning B2B Commerce to create a checkout in a store. This value is available in API version 48.0 and later.
  - **ContactRequestFlow** — ContactRequestFlow — A flow that lets customers request to be contacted by customer support. This flow is used to create contact request records. This value is available in API version 45.0 and later.
  - **CustomerLifecycle** — CustomerLifecycle — A Salesforce Surveys flow that lets you associate survey questions with different stages in customer lifecycles. This value is available in API version 49.0 and later and only when the Customer Lifecycle Designer license is enabled.
  - **CustomEvent** — CustomEvent — A process that is invoked when it receives a platform event message. In the UI, it’s an event process. This value is available in API version 41.0 and later.
  - **DataCaptureFlow** — DataCaptureFlow — In the UI, Data Capture flows configure the Form tab in the Field Service mobile app. When the Data Capture flow is launched, its Flow metadata is publicly available in JavaScript format. This value is available in API version 62.0 and later.
  - **DcvrFrameworkDataCaptureFlow** — DcvrFrameworkDataCaptureFlow — A screen flow that presents assessment questions from Discovery Framework. Launches when invoked by a user on a mobile device. This type of flow collects or displays information, requires user interaction, and works offline or online. This value is available in API version 62.0 and later.
  - **EvaluationFlow** — EvaluationFlow — A flow for evaluating custom entry and exit conditions in an orchestration. Uses the `isOrchestrationConditionMet` output variable and discards values from any other output variables. This value is available in API version 54.0 and later.
  - **FieldServiceMobile** — FieldServiceMobile — A flow for the Field Service mobile app. This value is available in API version 39.0 and later.
  - **FieldServiceWeb** — FieldServiceWeb — A flow for embedded Appointment Booking. Its UI label is Field Service Embedded Flow. This value is available in API version 41.0 and later.
  - **Flow** — Flow — A flow that requires user interaction because it contains one or more screens or local actions, choices, or dynamic choices. In the UI and Salesforce Help, it’s a screen flow. Screen flows can be launched from the UI, such as with a flow action, Lightning page, or web tab.
  - **FSCLending** — FSCLending — A flow for Financial Services Cloud Mortgage. This value is available in API version 46.0 and later.
  - **IdentityUserRegistrationFlow** — IdentityUserRegistrationFlow — A flow to handle user registration and updates for single sign-on with the authentication provider framework. Available in API version 64.0 and later.
  - **IndicatorResultFlow** — IndicatorResultFlow — A flow for Outcome Management that calculates and creates indicator results for a selected indicator performance period. This value is available with the Outcome Management license in API version 60.0 and later.
  - **IndividualObjectLinkingFlow** — IndividualObjectLinkingFlow — A flow that associates individuals with interactions such as voice calls, messaging sessions, or case-related emails. This value is available in API version 58.0 and later.
  - **InvocableProcess** — InvocableProcess — A process that another process or the Invocable Actions resource in REST API invokes. This value is available in API version 38.0 and later.
  - **Journey** — Journey — An audience-driven flow for Marketing Cloud. This value is available in API version 57.0 and later.
  - **LoginFlow** — LoginFlow — A flow for login. This value is available in API version 51.0 and later.
  - **LoyaltyManagementFlow** — LoyaltyManagementFlow — A flow for the Loyalty Management app that’s invokable by loyalty program processes. This value is available in API version 54.0 and later.
  - **Orchestrator** — Orchestrator — An orchestration that organizes flows into groups of steps contained in a series of stages. This value is available in API version 53.0 and later.
  - **PromptFlow** — PromptFlow — A flow for Prompt Builder. Pass data between Prompt Builder and the flow. This value is available in API version 60.0 and later.
  - **RecommendationStrategy** — RecommendationStrategy — Build recommendations for your users. A recommendation launches its assigned flow. This value is available in API version 54.0 and later. See [Flow Builder Strategies](https://help.salesforce.com/s/articleView?id=platform.nba_building_flow_builder_strategy.htm&type=5).
  - **RoutingFlow** — RoutingFlow — A flow for Salesforce Omni-Channel routing and other business logic. This value is available in API version 52.0 and later.
  - **Survey** — Survey — A flow for Salesforce Surveys. From the UI, this type of flow is created in Survey Builder. This value is available in API version 42.0 and later.
  - **SurveyEnrich** — SurveyEnrich — A Salesforce Surveys flow that uses the Survey Data Mapper. From the UI, this type of flow is created in the Survey Builder and requires an associated survey flow type. This value is available in API version 49.0 or later and only when the Customer Lifecycle Designer license is enabled.
  - **Workflow** — Workflow — A process that is invoked when a record is created or edited. In the UI and Salesforce Help, it’s a record change process.
  - **ActionPlan** — ActionPlan
  - **AppProcess** — AppProcess
  - **CartAsyncFlow** — CartAsyncFlow
  - **DigitalForm** — DigitalForm
  - **JourneyBuilderIntegration** — JourneyBuilderIntegration
  - **ManagedContentFlow** — ManagedContentFlow
  - **OrchestrationFlow** — OrchestrationFlow
  - **SalesEntryExperienceFlow** — SalesEntryExperienceFlow
  - **TransactionSecurityFlow** — TransactionSecurityFlow
  - **UserProvisioningFlow** — UserProvisioningFlow

### RecordTriggerType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 54.0
- **Description:** Specifies what type of record changes can start the flow. Available only when `triggerType` is `RecordBeforeSave`.
- **Possible values:**
  - **Create** — Create
  - **CreateAndUpdate** — CreateAndUpdate
  - **Delete** — Delete
  - **None** — None
  - **Update** — Update

### SourceTemplateId

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The template that the current flow was created from. This is a relationship field.

### SupportedEnvironments

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 63.0
- **Description:** The environment in which the flow can run. Valid values are:

- `Default`—The flow can run from a Visualforce component, Lightning page, flow action, or custom Aura component.
- `Offline`—The flow can run only offline. Flow types that support offline flows must set this value.
- `Slack`—The flow can run in Slack and the default environment. You specify the Slack flow environment when you save the flow.

### TriggerObjectOrEventId

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** ID of the object or platform event that triggers this flow.

This is a relationship field.

### TriggerObjectOrEventLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The label of the object or platform event that triggers this flow.

### TriggerOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The run order of a record-triggered flow, from 1 to 2,000. See "[Guidelines for Defining the Run Order of Record-Triggered Flows for an Object](https://help.salesforce.com/s/articleView?id=flow_concepts_trigger_guidelines.htm&type=5&language=en_US)" in Salesforce Help.

### TriggerType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 47.0
- **Description:** Specifies what causes the flow to run. If you exclude this field, the flow has no trigger and starts only when a user or app launches the flow.

Available only when `processType` is `AutoLaunchedFlow` or `PromptFlow`.
- **Possible values:**
  - **AutomationEvent** — AutomationEvent — The flow starts when an automation event such as an SMS subscription occurs. This value is available in API version 62.0 and later.
  - **CampaignMember** — CampaignMember — t the scheduled time, the flow performs actions on or sends messages to individuals from the selected campaign. This value is available in API version 67.0 and later.
  - **Capability** — Capability — The flow starts when the specified capability that the flow integrates with is invoked. This value is available in API version 60.0 and later.
  - **RecordQuery** — RecordQuery — At the scheduled time, the flow performs actions on or sends messages to individuals from the queried customer relationship management record. This value is available in API version 67.0 and later.
  - **DataCloudDataChange** — DataCloudDataChange — The flow starts when data model object (DMO) or calculated insight object (CIO) conditions are met. This value is available in API version 59.0 and later.
  - **DataGraphDataChange** — DataGraphDataChange — The flow starts when conditions are met in the specified data graph field. This value is available in API version 63.0 and later.
  - **EnterpriseScaleExternalSystemChange** — EnterpriseScaleExternalSystemChange — The flow runs when triggered by MuleSoft. This value is available in API version 67.0 and later.
  - **EventDrivenJourney** — EventDrivenJourney — Reserved for internal use.
  - **ExternalSystemChange** — ExternalSystemChange — The flow starts when an external system change event is received. This value is available in API version 61.0 and later.
  - **FormSubmissionEvent** — FormSubmissionEvent — The flow runs when a user submits data via a webform. In Flow Builder, this value corresponds to `Form`. This value is available in API version 60.0 and later.
  - **IndivRelatedRecord** — IndivRelatedRecord — The flow starts when an object or an object with fields related to an individual is created or updated. This value is available in API version 66.0 and later.
  - **List** — List — At the scheduled time, the flow performs actions on or sends messages to individuals from the selected list. This value is available in API version 67.0 and later.
  - **PlatformEvent** — PlatformEvent — The flow starts when a platform event message is received. This value is available in API version 49.0 and later.
  - **RecordAfterSave** — RecordAfterSave — The flow starts after a record is saved. This value is available in API version 49.0 and later.
  - **RecordBeforeDelete** — RecordBeforeDelete — Deleting a record triggers an autolaunched flow before the record is deleted from the database. This value is available in API version 50.0 and later.
  - **RecordBeforeSave** — RecordBeforeSave — Creating and/or updating a record triggers an autolaunched flow to make additional updates to that record before it's saved to the database. This value is available in API version 48.0 and later.
  - **Scheduled** — Scheduled — The flow starts at the scheduled time. This value is available in API version 47.0 and later.
  - **Segment** — Segment — At the scheduled time, the flow performs actions on or sends messages to individuals from the selected segment. This value is available in API version 56.0 and later.

### VersionNumber

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The flow’s version number.

## Usage

Use this object to query information about flow definitions.

