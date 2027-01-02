---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab6eb3bef53afe6274ff152a0169d598532887e2f8a26e72004f84ebdd7f4404
title: Flow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-flow.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d41b246211381ef0645b8f584e4a031e878c17372e28273ca93ee9524ce6181
products:
  - Salesforce Platform
---

# Flow

Use the Flow object to retrieve and update specific flow versions.

With Flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications. For information about the corresponding UI-based flow building tool, see [Flow Builder](https://help.salesforce.com/articleView?id=flow_builder.htm) in Salesforce Help.

When using the Tooling API to work with flows, consider that:

- You can describe information for a flow installed from a managed package but not its metadata.
- Every time you update a flow version, you actually delete the existing flow version and create a flow version from it, with a new ID.
- To activate a flow, change the Status field to active.

You can delete a flow version as long as it isn’t active and has no paused interviews. If the flow version has paused interviews, wait for those interviews to resume and finish, or delete them.

**note:** Legacy flows created with the Desktop Flow Designer can’t be modified with the API. Update your flow by recreating it with Flow Builder.

## Version

Introduced in API version 34.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### AccessType

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Possible values:**
  - **Open** — Open
  - **NamespaceRestricted** — NamespaceRestricted

### ApiVersion

- **Type:** double
- **Required:** No
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 50.0
- **Description:** The API version that defines the execution behavior of the flow. Flows created before API version 50.0 display an API version of 0 on the Flows list view in Setup. To display the correct API version number, create another version of the flow, and set the API version for running the flow to 49.0 or later.

### AreMetricsLoggedToDataCloud

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### DefinitionId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The ID of this flow’s FlowDefinition.
- **Relationship name:** Definition
- **Relationship type:** relationship

### Description

- **Type:** textarea
- **Required:** No
- **Properties:** Nillable
- **Description:** A description of the flow, such as what it’s meant to do or how it works.

### Environments

- **Type:** multipicklist
- **Required:** No
- **Properties:** Filter, Nillable
- **Introduced:** API version 55.0
- **Description:** Indicates where a flow can run.

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Create, Group, Nillable
- **Description:** The full name of the flow in the Metadata API.

A unique name for the flow that contains only underscores and alphanumeric characters. The name must be unique across the org, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

To deploy or retrieve a version, you can specify the version number. For example, `sampleFlow-3` specifies version 3 of the flow whose unique name is sampleFlow. If you don’t specify a version number, the flow is the latest version.

### IsOverridable

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### IsPaused

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### IsTemplate

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 45.0
- **Description:** Indicates whether the process or flow is a template. When installed from managed packages, processes and flows can’t be viewed or cloned by subscribers because of intellectual property (IP) protection. But when those processes and flows are templates, subscribers can open them in a builder, clone them, and customize the clones.

Default: false
- **Default value:** false

### ManageableState

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package:

- `beta`
- `deleted`
- `deprecated`
- `deprecatedEditable`
- `installed`
- `installedEditable`
- `released`
- `unmanaged`
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Label for the flow. In the UI, this field is Flow Label.

### Metadata

- **Type:** complexvalue
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Description:** The flow’s metadata.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance. If the flow is part of a managed package, this field is Null. Metadata isn’t returned for flows in managed packages, unless the flows are templates.

### OverriddenFlow

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### ProcessType

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 64.0
- **Description:** The type of the flow. Valid values are:

- `ActivityObjectMatchingFlow`—A flow that launches when Einstein Activity Capture detects and captures a new activity, such as an email. This type of flow runs in the background without user interaction. This value is available with Sync Email as Salesforce Activity in API version 64.0 and later.
- `Appointments`—A flow for Lightning Scheduler. This value is available in API version 44.0 and later.
- `ApprovalWorkflow`—A flow that's used to manage Approval Processes in Revenue Cloud. This value is available in API version 61.0 and later.
- `AutoLaunchedFlow`—A flow that doesn’t require user interaction.
- `CheckoutFlow`—A flow used in Lightning B2B Commerce to create a checkout in a store. This value is available in API version 48.0 and later.
- `ContactRequestFlow`—A flow that lets customers request that customer support get back to them. This flow is used to create contact request records. This value is available in API version 45.0 and later.
- `CustomerLifecycle`—A Salesforce Surveys flow that lets you associate survey questions with different stages in customer lifecycles. This value is available in API version 49.0 and later and only when the Customer Lifecycle Designer license is enabled.
- `CustomEvent`—A process that is invoked when it receives a platform event message. In the UI, it’s an event process. This value is available in API version 41.0 and later.
- `FieldServiceMobile`—A flow for the Field Service mobile app. This value is available in API version 39.0 and later.
- `FieldServiceWeb`—A flow for embedded Appointment Booking. Its UI label is Field Service Embedded Flow. This value is available in API version 41.0 and later.
- `Flow`—A flow that requires user interaction because it contains one or more screens or local actions, choices, or dynamic choices. In the UI and Salesforce Help, it’s a screen flow. Screen flows can be launched from the UI, such as with a flow action, Lightning page, or web tab.
- `FSCLending`—A flow for Financial Services Cloud Mortgage. This value is available in API version 46.0 and later.
- `IndicatorResultFlow`—A flow for Outcome Management that calculates and creates indicator results for a selected indicator performance period. This value is available with the Outcome Management license in API version 60.0 and later.
- `FSCLending`—A flow for login. This value is available in API version 51.0 and later.
- `IdentityUserRegistrationFlow`—A flow that creates users when they register and updates existing users when they log in via a single sign-on process that uses the authentication provider framework.
- `InvocableProcess`—A process that can be invoked by another process or the Invocable Actions resource in REST API. This value is available in API version 38.0 and later.
- `LoyaltyManagementFlow`—A flow for the Loyalty Management app and can be invoked by loyalty program processes. This value is available in API version 54.0 and later.
- `PromptFlow`—A flow for Prompt Builder. Pass data between Prompt Builder and the flow. This value is available in API version 60.0 and later.
- `RoutingFlow`—A flow for Salesforce Omni-Channel routing and other business logic. This value is available in API version 52.0 and later.
- `Survey`—A flow for Salesforce Surveys. From the UI, this type of flow is created in Survey Builder. This value is available in API version 42.0 and later.
- `SurveyEnrich`—A Salesforce Surveys flow that uses the Survey Data Mapper. From the UI, this type of flow is created in the Survey Builder and requires an associated survey flow type. This value is available in API version 49.0 or later and only when the Customer Lifecycle Designer license is enabled.
- `Workflow`—A process that is invoked when a record is created or edited. In the UI and Salesforce Help, it’s a record change process.

These values are reserved for future use.

- `ActionPlan`
- `AppProcess`
- `CartAsyncFlow`
- `DigitalForm`
- `Journey`
- `JourneyBuilderIntegration`
- `LoginFlow`
- `ManagedContentFlow`
- `OrchestrationFlow`
- `RecommendationStrategy`
- `SalesEntryExperienceFlow`
- `TransactionSecurityFlow`
- `UserProvisioningFlow`

This value has significant impact on validation when saving the flow and on the flow’s runtime behavior. Don’t change this value unless you understand the flow properties of the specified type.

Across flow versions, you can change the type only from `Flow` to `AutoLaunchedFlow` or vice versa. Before you change the flow type, make sure that the flow contains only elements, resources, and functionality that the new flow type supports.
- **Possible values:**
  - **AutoLaunchedFlow** — Autolaunched Flow
  - **Flow** — Screen Flow
  - **Workflow** — Record Change Process
  - **CustomEvent** — Platform Event Process
  - **InvocableProcess** — Invocable Process
  - **LoginFlow** — Login Flow
  - **ActionPlan** — Action Plan
  - **JourneyBuilderIntegration** — Journey Builder Integration
  - **UserProvisioningFlow** — User Provisioning Flow
  - **Survey** — Survey
  - **SurveyEnrich** — Survey Enrich Flow
  - **Appointments** — Salesforce Scheduler Flow
  - **FSCLending** — Mortgage Flow
  - **DigitalForm** — Digital Form Flow
  - **FieldServiceMobile** — Field Service Mobile Flow
  - **OrchestrationFlow** — Orchestration Flow
  - **FieldServiceWeb** — Embedded Appointment Management Flow
  - **TransactionSecurityFlow** — Transaction Security Flow
  - **ContactRequestFlow** — Contact Request Flow
  - **ManagedContentFlow** — Managed Content Flow
  - **CheckoutFlow** — Checkout Flow
  - **CartAsyncFlow** — Cart Async Flow
  - **DataCaptureFlow** — Data Capture Flow
  - **CustomerLifecycle** — Customer Lifecycle Flow
  - **Journey** — Audience-Driven Flow
  - **RecommendationStrategy** — Recommendation Strategy
  - **Orchestrator** — Flow Orchestration
  - **RoutingFlow** — Omni-Channel Flow
  - **ServiceCatalogItemFlow** — Employee Service Catalog Item Flow
  - **EvaluationFlow** — Evaluation Flow
  - **LoyaltyManagementFlow** — Loyalty Management Flow
  - **ManagedContentAuthoringWorkflow** — Flow Orchestration for CMS
  - **ActionCadenceAutolaunchedFlow** — Cadence Autolaunched Flow
  - **ActionCadenceStepFlow** — Cadence Step Flow
  - **CadenceStepReviewCriteriaFlow** — Cadence Step Review Criteria Autolaunched Flow
  - **IndicatorResultFlow** — Indicator Result Flow
  - **IndividualObjectLinkingFlow** — Individual-Object Linking Flow
  - **PromptFlow** — Prompt Flow
  - **ApprovalWorkflow** — Flow Approval Processes
  - **DcvrFrameworkDataCaptureFlow** — Discovery Framework Data Capture Flow
  - **ActivityObjectMatchingFlow** — Activity-Object Matching Flow
  - **ActionableEventManagementFlow** — Actionable Event Management Flow
  - **StageManagementEvaluationFlow** — Stage Management Evaluation Flow
  - **IdentityUserRegistrationFlow** — Identity User Registration Flow
  - **AgxBackgroundFlow** — Guided Experience Background Flow
  - **AgxDataRetrievalFlow** — Guided Experience Data Retrieval Flow
  - **AgxScreenFlow** — Guided Experience Screen Flow
  - **AgxOrchestrationFlow** — Guided Experience Orchestration
  - **AgxOverviewFlow** — Guided Experience Overview Flow
  - **UnifiedSchedulingFlow** — Workforce Scheduling Flow
  - **AutoApprovalEvaluationFlow** — Auto-Approval Evaluation Flow

### ProgressStatus

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Possible values:**
  - **Draft** — Draft
  - **Scheduled** — Scheduled
  - **PreparingData** — Preparing
  - **InProgress** — Activated
  - **Finishing** — Finishing
  - **Completed** — Completed
  - **Canceled** — Canceled
  - **Error** — Error
  - **UnderReview** — Under Review

### RunInMode

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 48.0
- **Description:** The mode that the flow runs in.
- **Possible values:**
  - **DefaultMode** — DefaultMode — The flow version runs in system or user context, depending on how the flow is launched.
  - **SystemModeWithSharing** — SystemModeWithSharing — The flow version always runs in system mode with sharing. The flow respects org-wide default settings, role hierarchies, sharing rules, manual sharing, teams, and territories. But it doesn’t respect object permissions, field-level access, or other permissions of the running user.
  - **SystemModeWithoutSharing** — SystemModeWithoutSharing — The flow version always runs in system mode without sharing. The flow can access all data.
  - **UserMode** — UserMode — The flow version runs with the user's security context explicitly enforced, without inheriting sharing settings from the calling context. This value is available in API version 68.0 and later.

### SourceTemplate

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### Status

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The flow’s status.

- `Active`
- `Draft`
- `Obsolete`
- `UnderReview`
- `InvalidDraft`
- **Possible values:**
  - **Active** — Active
  - **Draft** — Inactive
  - **Obsolete** — Inactive
  - **InvalidDraft** — Draft
  - **UnderReview** — Under Review

### TimeZoneSidKey

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 56.0
- **Description:** The ID that defines the time zone in which the flow runs.

### TriggerOrder

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### VersionNumber

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The flow’s version number.

