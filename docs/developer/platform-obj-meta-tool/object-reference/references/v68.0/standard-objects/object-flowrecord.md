---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2682b504cebc259a9b4d1e3be65e4cf9d5378775a7cae0465e856e525f51aa7f
title: FlowRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-flowrecord.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b45cc248d1ee076b31de5f152fa0f07c8cc7a19d14bffc825953e8f779b4bd34
products:
  - Salesforce Platform
---
# FlowRecord

Represents the details of a flow.

## Version

Introduced in API version 58.0.

## Supported Calls

`delete()`, `query()`, `update()`

## Fields

### ActivationId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0
- **Description:** The ID of the marketing segment activation.

This field is a relationship field.
- **Relationship name:** Activation
- **Relationship type:** relationship
- **Refers to:** MarketSegmentActivation

### ActiveVersionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** The ID of the active flow version.

This field is a relationship field.
- **Relationship name:** ActiveVersion
- **Relationship type:** relationship
- **Refers to:** [FlowRecordVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecordversion.html)

### ApiName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0

### ApiVersion

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** The API version of the flow record.

### AreMetricsLoggedToDataCloud

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 63.0
- **Description:** Indicates whether this flow’s metrics are logged in Data Cloud. The default value is false.
- **Default value:** false

### AssociatedRecordId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the record the flow is associated with.

This field is a polymorphic relationship field.
- **Relationship name:** AssociatedRecord
- **Relationship type:** polymorphic
- **Refers to:** [BotDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botdefinition.html), [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), CampaignTemplate, [FlowRecord](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecord.html)

### Builder

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** The name of the tool that created this flow. Valid values are:

- `Cloud Flow Designer`
- `Flow Builder`
- `Swing Designer`

This field is available in API version 61.0 and later.

### CampaignTemplateDefinitionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Relationship name:** CampaignTemplateDefinition
- **Relationship type:** relationship
- **Refers to:** CampaignTemplateDefinition

### CapacityCategory

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0
- **Description:** The category that determines the usage limits of the flow. Possible values are:

- Marketing Cloud Flow

This field is available in API version 62.0 and later.
- **Possible values:**
  - **Marketing Cloud Flow** — Marketing Cloud Flow

### DataSpaceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Relationship name:** DataSpace
- **Relationship type:** relationship
- **Refers to:** DataSpace

### Description

- **Type:** textarea
- **Properties:** Nillable, Update
- **Description:** The description of the flow.

### ElementEntries

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 67.0

### ElementErrors

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 67.0

### EnrlEligibilityCriteriaId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Relationship name:** EnrlEligibilityCriteria
- **Relationship type:** relationship
- **Refers to:** EnrollmentEligibilityCriteria

### ErrorCode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 59.0
- **Description:** The error code if the flow element run encountered an error.
- **Possible values:**
  - **ACTIVATING_USER_ACCOUNT_DEACTIVATED** — ACTIVATING_USER_ACCOUNT_DEACTIVATED — We can't run this flow because the user who activated it has a deactivated user record.
  - **ACTIVATING_USER_LOST_PERMISSIONS** — ACTIVATING_USER_LOST_PERMISSIONS — We can't run this flow because the user that activated it no longer has permission to it.
  - **CANNOT_PUBLISH_SEGMENT** — CANNOT_PUBLISH_SEGMENT — We can't run this flow because we can't publish the segment it's using. Contact Salesforce Customer Support and ask for help with the error ID.
  - **CANNOT_QUERY_SEGMENT_MEMBER_DATA** — CANNOT_QUERY_SEGMENT_MEMBER_DATA — We can't run this flow because we can't query the segment membership data it's using. Contact Salesforce Customer Support and ask for help with the error ID.
  - **CANNOT_RUN_ACTIVATION_TRIGGERED_FLOW** — CANNOT_RUN_ACTIVATION_TRIGGERED_FLOW — Something went wrong with your automation. Contact Salesforce Customer Support and ask for help with the error ID.
  - **CANNOT_REFRESH_DATA_STREAM** — CANNOT_REFRESH_DATA_STREAM — We can't run this flow because we can't refresh your data stream metadata. Contact Salesforce Customer Support and ask for help with the error ID.
  - **CANNOT_REFRESH_IDENTITY_RES_DATA** — CANNOT_REFRESH_IDENTITY_RES_DATA — We can't run this flow because we can't refresh your identity resolution data. Contact Salesforce Customer Support and ask for help with the error ID.
  - **CANNOT_REFRESH_IDENTITY_RES_METADATA** — CANNOT_REFRESH_IDENTITY_RES_METADATA — We can't run this flow because we can't refresh your identity resolution metadata. Contact Salesforce Customer Support and ask for help with the error ID.
  - **CANNOT_UPDATE_DATASTREAM_METADATA** — CANNOT_UPDATE_DATASTREAM_METADATA — We can't run this flow because we can't update your DataStream metadata. Contact Salesforce Customer Support and ask for help with the error ID.
  - **CREATE_EXPERIMENT_ERROR** — CREATE_EXPERIMENT_ERROR — We can't run this flow because an error occurred while executing the Path Experiment element. To try again, save and activate a new version of the flow.
  - **DATA_ACTION_STATUS_ERROR** — DATA_ACTION_STATUS_ERROR — We can’t run this flow because we couldn’t create the data action. To try again, save and activate a new version of the flow.
  - **FLOW_FAILED_TO_START** — FLOW_FAILED_TO_START — This flow failed to start. Contact Salesforce Customer Support and ask for help with the error ID.

### ErrorDetails

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 59.0
- **Description:** The error ID.

### FlowCategory

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The API name of a category. Sharing rules assign permissions to view and edit flows by category and subcategory.

### FlowDefinition

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Represents the flow definition.

### FlowLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 61.0

### FlowSubcategory

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The API name of a subcategory. Sharing rules assign permissions to view and edit flows by category and subcategory.

### FlowTags

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0

### FlowType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 60.0
- **Description:** The label of a flow type. `FlowType` consolidates `ProcessType` and `TriggerType` into one field. `FlowType` is used with permissions, so admins can control access to each flow type.
- **Possible values:**
  - **Action Cadence Step Screen Flow** — Action Cadence Step Screen Flow — Launches from a cadence step. This type of flow collects or displays information and requires user interaction.
  - **Action Plan Autolaunched Flow** — Action Plan Autolaunched Flow — Launches an action plan task from an action plan when conditions in the associated action plan template process are met. This type of flow runs in the background without user interaction.
  - **Activity-Object Matching No Trigger Flow** — Activity-Object Matching No Trigger Flow — Launches when Einstein Activity Capture detects and captures a new activity, such as an email. This type of flow runs in the background without user interaction. Requires Sync Email as Salesforce Activity to be enabled.
  - **Activation-Triggered Autolaunched Flow** — Activation-Triggered Autolaunched Flow — Launches when an activation is published. This type of flow runs in the background without user interaction.
  - **Admin Automation Event-Triggered Flow** — Admin Automation Event-Triggered Flow — Launches when invoked by Apex, processes, REST API, and more. This type of flow runs in the background without user interaction.
  - **Autolaunched Approval Orchestration** — Autolaunched Approval Orchestration — Launches when invoked by Apex, REST API, custom buttons, or custom links. An approval orchestration lets you create a multi-step, multi-user approval process.
  - **Autolaunched No Trigger Flow** — Autolaunched No Trigger Flow — Launches when invoked by processes or code such as Apex and REST API. This type of flow runs in the background without user interaction.
  - **Autolaunched No Trigger Orchestration** — Autolaunched No Trigger Orchestration — Launches when invoked by Apex, REST API, custom buttons, or custom links. An orchestration lets you create a multi-step, multi-user process.
  - **Automation Event-Triggered Autolaunched Flow** — Automation Event-Triggered Autolaunched Flow — Launches when invoked by Apex, processes, REST API, and more. This type of flow runs in the background without user interaction.
  - **Automation Event-Triggered Flow** — Automation Event-Triggered Flow — Launches when a user performs an automation event, like subscribing to SMS messages. This type of flow runs in the background without user interaction.
  - **Automation Event-Triggered Flow v0** — Automation Event-Triggered Flow v0 — Deprecated. Launches when a user performs an automation event, like subscribing to SMS messages. This type of flow runs in the background without user interaction.
  - **Campaign Member** — Campaign Member — Launches when scheduled to perform actions on or send messages to individuals from the selected campaign member. This value is available in API version 67.0 and later.
  - **Cart Async Autolaunched Flow** — Cart Async Autolaunched Flow — Launches when invoked by a cart change, such as an Add to Cart. This type of flow runs in the background without user interaction.
  - **Checkout Screen Flow** — Checkout Screen Flow — Create a screen flow that implements a Commerce Cloud checkout process. This type of flow collects or displays information and requires user interaction.
  - **CMS Workflow Orchestration Autolaunched** — CMS Workflow Orchestration Autolaunched — Launches when invoked from the Workflows component in a CMS workspace. This type of orchestration lets you create a multi-step, multi-user process to create, edit, organize, and manage digital content from a centralized location.
  - **Contact Request Screen Flow** — Contact Request Screen Flow — Launches when invoked by a customer, allowing them to enter contact details into a self-service form. This type of flow collects or displays information and requires user interaction.
  - **Customer Lifecycle Record-Triggered After Save Flow** — Customer Lifecycle Record-Triggered After Save Flow — Launches after a customer lifecycle map is saved and changes records related to the triggering record. This type of flow runs in the background without user interaction.
  - **Data Cloud Data Change Flow** — Data Cloud Data Change Flow — Launches when a record from a Data Cloud data model object or a calculated insight object is changed and meets the specified conditions. This type of flow runs in the background without user interaction.
  - **Data Graph-Triggered Autolaunched Flow** — Data Graph-Triggered Autolaunched Flow — Launches when invoked by Apex, processes, REST API, and more. This type of flow runs in the background without user interaction.
  - **Data Graph-Triggered Flow** — Data Graph-Triggered Flow — Launches when invoked by Apex, processes, REST API, and more. This type of flow runs in the background without user interaction.
  - **Data Graph-Triggered Flow v0** — Data Graph-Triggered Flow v0 — Deprecated. Launches when invoked by Apex, processes, REST API, and more. This type of flow runs in the background without user interaction.
  - **Digital Form Screen Flow** — Digital Form Screen Flow — Launches from app extensions. This type of flow collects or displays information and requires user interaction.
  - **Discovery Framework Data Capture Screen Flow (Beta)** — Discovery Framework Data Capture Screen Flow (Beta) — Launches when invoked by a user on a mobile device and presents assessment questions from Discovery Framework. This type of flow collects or displays information and requires user interaction.
  - **Employee Service Catalog Item Screen Flow** — Employee Service Catalog Item Screen Flow — Launches when invoked by a user and allows them to browse and order items from the Employee Service Catalog. This type of flow collects or displays information and requires user interaction.
  - **Enterprise Scale External System Change-Triggered Flow** — Enterprise Scale External System Change-Triggered Flow — Launches when invoked by MuleSoft. This value is available in API version 67.0 and later.
  - **Evaluation Autolaunched Flow** — Evaluation Autolaunched Flow — Launches when invoked by an orchestration to evaluate custom criteria for a stage or step. To indicate that the criteria are met, set the output variable `isOrchestrationConditionMet` to `true`. This type of flow runs in the background without user interaction.
  - **External System Change-Triggered Flow** — External System Change-Triggered Flow — Launches when an event is received from an external system. This type of flow runs in the background without user interaction.
  - **Event-Driven Flow** — Event-Driven Flow — Launches when an event is received. This type of flow runs in the background without user interaction.
  - **Field Service Mobile Screen Flow** — Field Service Mobile Screen Flow — Launches when invoked by a user in the Field Service mobile app. This type of flow collects or displays information and requires user interaction.
  - **Field Service Web Screen Flow** — Field Service Web Screen Flow — Launches from the Field Service app and lets users schedule, modify, or cancel an appointment in a web browser. This type of flow requires user interaction.
  - **Form-Triggered Autolaunched Flow** — Form-Triggered Autolaunched Flow — Launches when a web visitor submits a marketing form. This type of flow runs in the background without user interaction.
  - **Form-Triggered Flow** — Form-Triggered Flow — Launches when a web visitor submits a marketing form. This type of flow runs in the background without user interaction.
  - **Form-Triggered Flow v0** — Form-Triggered Flow v0 — Deprecated. Launches when a web visitor submits a marketing form. This type of flow runs in the background without user interaction.
  - **Identity User Registration Flow** — Identity User Registration Flow — Launches when a user logs in via a single sign-on process that uses the authentication provider framework. After the third-party identity provider authenticates the user, the flow creates a user or updates an existing user. This type of flow runs in the background without user interaction.
  - **Indicator Result Screen Flow** — Indicator Result Screen Flow — Launches a screen flow when initiated by a user to calculate and create indicator results for a selected indicator performance period.
  - **Individual-Object Linking Screen Flow** — Individual-Object Linking Screen Flow — Launches when invoked by an agent to link a record like a case or messaging session to a contact, lead, person account, or employee. This type of flow collects or displays information and requires user interaction.
  - **List** — List — Launches when scheduled to perform actions on or send messages to individuals from the selected list. This value is available in API version 67.0 and later.
  - **Login Screen Flow** — Login Screen Flow — Launches when a user tries to log in to Salesforce. This type of flow extends Salesforce's default authentication process by sending users with certain profiles through a flow when they log in and requires user interaction.
  - **Loyalty Management Autolaunched Flow** — Loyalty Management Autolaunched Flow — Launches when invoked by a loyalty program process, and contains Assignment, Decision, and Action elements. The Action element in this type of flow supports Apex and quick actions. This type of flow runs in the background without user interaction.
  - **Managed Content Autolaunched Flow** — Managed Content Autolaunched Flow — Launches when invoked by the ManagedContentRelease translator. This type of flow runs in the background without user interaction.
  - **Mortgage Lending Screen Flow** — Mortgage Lending Screen Flow — Launches when invoked by a user and allows them to provide Financial Service Cloud mortgage application details. This type of flow requires user interaction.
  - **Platform Event Triggered Flow** — Platform Event Triggered Flow — Launches when a platform event occurs. This type of flow runs in the background without user interaction.
  - **Process Builder Autolaunched Process** — Process Builder Autolaunched Process — Launched when invoked from a Process Builder process. This type of flow runs in the background without user interaction.
  - **Process Builder Custom Event Process** — Process Builder Custom Event Process — A process created in Process Builder that launches when a custom event message is received. This type of process runs in the background without user interaction.
  - **Process Builder Workflow** — Process Builder Workflow — Launches when a record is created or updated. This type of process runs in the background without user interaction.
  - **Prompt Template Capability-Triggered Flow** — Prompt Template Capability-Triggered Flow — Launches from a prompt template. This type of flow adds prompt instructions to the associated prompt template and runs in the background without user interaction.
  - **Recommendation Strategy Autolaunched Flow** — Recommendation Strategy Autolaunched Flow — Build a personalized list of recommendations. When a recommendation is selected, it launches its assigned flow. Used by Einstein Next Best Action. Show recommendations in Lightning App Builder with the Einstein Next Best Action component and in Experience Builder with the Suggested Actions component.
  - **Record-Triggered After Save Flow** — Record-Triggered After Save Flow — Launches after a record is created or updated and has been saved. This type of flow can make changes only to records related to the triggering record and runs in the background without user interaction.
  - **Record-Triggered After Save Approval Orchestration** — Record-Triggered After Save Approval Orchestration — Launches when a record is created or updated. An approval orchestration lets you create a multi-step, multi-user approval process.
  - **Record-Triggered After Save Orchestration** — Record-Triggered After Save Orchestration — Launches when a record is created or updated. An orchestration lets you create a multi-step, multi-user process. This type of flow runs in the background without user interaction.
  - **Record-Triggered Before Delete Flow** — Record-Triggered Before Delete Flow — Launches when a record is deleted. This type of flow runs in the background without user interaction.
  - **Record-Triggered Before Save Flow** — Record-Triggered Before Save Flow — Launches after a record is created or updated, but hasn't been saved. This type of flow can make changes only to the triggering record and runs in the background without user interaction.
  - **Record Query** — Record Query — Launches when scheduled to perform actions on or send messages to individuals from the queried customer relationship management record. This value is available in API version 67.0 and later.
  - **Routing Autolaunched Flow** — Routing Autolaunched Flow — Launches when a customer initiates a chat, voice, or messaging conversation and routes the work item to a queue, skill, agent, or bot. This type of flow runs in the background without user interaction.
  - **Schedule-Triggered Flow** — Schedule-Triggered Flow — Launches at a specified time and frequency for each record that meets the flow criteria. This type of flow runs in the background without user interaction.
  - **Scheduler Appointments Screen Flow** — Scheduler Appointments Screen Flow — Launches when invoked by a user and lets them schedule appointments in Salesforce Scheduler. This type of flow collects or displays information and requires user interaction.
  - **Screen Flow** — Screen Flow — Launches from Lightning pages, Experience Cloud sites, quick actions and more. This type of flow collects or displays information and requires user interaction.
  - **Segment-Triggered Autolaunched Flow** — Segment-Triggered Autolaunched Flow — Launches when activated or when scheduled for qualified Data Cloud segment members. This type of flow runs in the background without user interaction.
  - **Segment-Triggered Flow** — Segment-Triggered Flow — Launches when activated or when scheduled for qualified Data Cloud segment members. This type of flow runs in the background without user interaction.
  - **Segment-Triggered Flow v0** — Segment-Triggered Flow v0 — Deprecated. Launches when activated or when scheduled for qualified Data Cloud segment members. This type of flow runs in the background without user interaction.
  - **Stage Management Evaluation Autolaunched Flow** — Stage Management Evaluation Autolaunched Flow — Launches when invoked by a stage transition in Stage Management to evaluate custom criteria for a stage or step. To indicate that the criteria are met, set the output variable isCriteriaMet to True.
  - **Survey Enrich Autolaunched Flow** — Survey Enrich Autolaunched Flow — Launches in the context of a survey response and can't execute without a corresponding survey. Use it to conditionally map a response to a record, create records, or send notifications. This type of flow runs in the background without user interaction.
  - **Survey Screen Flow** — Survey Screen Flow — Launches when invoked by an internal or external survey participant. This type of flow saves participant feedback as survey response records and requires user interaction.
  - **Transaction Security Autolaunched Flow** — Transaction Security Autolaunched Flow — Used by Condition Builder to declaratively build customized security policies to protect data. This type of flow runs in the background without user interaction.
  - **User Provisioning Screen Flow** — User Provisioning Screen Flow — Launches when invoked by a user and allows them to create a user account and link it to a third-party service or app. This type of flow requires user interaction.

### Health

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 67.0
- **Description:** The value of `ElementErrors` divided by `ElementEntries` multiplied by 100.

### InstalledPackageName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0

### IsCitizenEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 61.0
- **Default value:** false

### IsOverridable

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 61.0
- **Description:** Indicates whether the flow record version is overridable. The default value is `false`.
- **Default value:** false

### IsPaused

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 60.0
- **Description:** Indicates whether the segment-triggered flow is paused (`true`) or not (`false`). When the value is `true`, no additional records are processed until the flow is resumed. The default value is `false`.
- **Default value:** false

### IsTemplate

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 61.0
- **Description:** Indicates whether the flow record version is a template. Template flow record versions are automatically shared with all users in your Salesforce org. The default value is `false`.
- **Default value:** false

### ListId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 67.0
- **Relationship name:** List
- **Relationship type:** polymorphic
- **Refers to:** ActionableList, [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html)

### LogsEnabledFlowVersion

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Description:** The version number of the flow that enabled persistent logging.

### ManageableState

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 61.0

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The label of the flow.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** The namespace prefix associated with the flow record.

### OverriddenById

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** The ID of the flow that’s overriding the current flow.

This field is a relationship field.
- **Relationship name:** OverriddenBy
- **Relationship type:** relationship
- **Refers to:** [FlowRecord](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecord.html)

### OverriddenFlowId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** The ID of the flow that the current flow is overriding.

This field is a relationship field.
- **Relationship name:** OverriddenFlow
- **Relationship type:** relationship
- **Refers to:** [FlowRecord](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecord.html)

### ProgressStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The progress status of the flow.
- **Possible values:**
  - **Canceled** — Canceled — Indicates a flow that has been deactivated by a user who doesn’t process previously added records. No additional records are added to this flow.
  - **Completed** — Completed — Indicates a flow that is complete. No additional records are eligible to be processed in this flow.
  - **Draft** — Draft — Indicates a flow that is under construction and isn’t active yet. This status can be invalid because it needs additional information before it can be activated by the user.
  - **Error** — Error — Indicates a flow that has been deactivated because it encountered an error. When the error occurs, the error details are emailed to up to 5 users with the Manage Flows permission who most recently logged into Salesforce.
  - **Finishing** — Finishing — Indicates a flow that has been deactivated by a user, but is finishing previously added records that are eligible to run to completion. No additional records are added to this flow.
  - **InProgress** — InProgress — Indicates a flow that is running or ready to run.
  - **PreparingData** — PreparingData — Indicates a flow that is preparing the necessary data to run. This process can take up to 2 hours.
  - **Scheduled** — Scheduled — Indicates a flow scheduled to start on the date and time selected by the user.
  - **UnderReview** — UnderReview — Indicates a flow that is under review before it is activated. This value is available in API version 64.0 and later.

### ScheduledStartDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time that the flow is scheduled to start.

### SegmentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the segment used in the flow.

This field is a relationship field.
- **Relationship name:** Segment
- **Relationship type:** relationship
- **Refers to:** MarketSegment

### SourceTemplateId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** The ID of the template from which the current flow was created.

This field is a relationship field.
- **Relationship name:** SourceTemplate
- **Relationship type:** relationship
- **Refers to:** [FlowRecord](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecord.html)

### StartSource

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0

### TriggerObjectOrEventLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** The label of the object or platform event that triggers this flow.

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The trigger type of the flow. Specifies what causes the flow to run.
- **Possible values:**
  - **Activation** — Activation — The flow starts when an activation is published. This type of flow runs in the background without user interaction. This value is available in API version 64.0 and later.
  - **AdminAutomationEvent** — AdminAutomationEvent — The flow starts when an automation event is received. This type of flow runs in the background without user interaction. This value is available in API version 64.0 and later.
  - **Automation Event** — Automation Event — The flow starts when an automation event such as an SMS subscription occurs. This value is available in API version 62.0 and later.
  - **CampaignMember** — CampaignMember — The flow starts at the scheduled time of a campaign member. This value is available in API version 67.0 and later.
  - **Capability** — Capability — The flow starts when the specified capability that the flow integrates with is invoked. This value is available in API version 60.0 and later.
  - **DataCloudDataChange** — DataCloudDataChange — The flow starts when data model object (DMO) or calculated insight object (CIO) conditions are met. This value is available in API version 59.0 and later.
  - **DataGraphDataChange** — DataGraphDataChange — The flow starts when conditions are met in the specified data graph field. This value is available in API version 63.0 and later.
  - **EnterpriseScaleExternalSystemChange** — EnterpriseScaleExternalSystemChange — The flow starts when triggered by MuleSoft. This value is available in API version 67.0 and later.
  - **EventDrivenJourney** — EventDrivenJourney — Reserved for internal use.
  - **ExternalSystemChange** — ExternalSystemChange — The flow starts when an external system change event is received. This value is available in API version 61.0 and later.
  - **FormSubmissionEvent** — FormSubmissionEvent — The flow runs when a user submits data via a webform. In Flow Builder, this value corresponds to `Form`. This value is available in API version 60.0 and later.
  - **List** — List — The flow starts at the scheduled time of a list. This value is available in API version 67.0 and later.
  - **PlatformEvent** — PlatformEvent — The flow starts when a platform event message is received. This value is available in API version 49.0 and later.
  - **RecordAfterSave** — RecordAfterSave — The flow starts after a record is saved. This value is available in API version 49.0 and later.
  - **RecordBeforeDelete** — RecordBeforeDelete — Deleting a record triggers an autolaunched flow before the record is deleted from the database. This value is available in API version 50.0 and later.
  - **RecordBeforeSave** — RecordBeforeSave — Creating and/or updating a record triggers an autolaunched flow to make additional updates to that record before it's saved to the database. This value is available in API version 48.0 and later.
  - **RecordQuery** — RecordQuery — The flow starts at the scheduled time of a queried customer relationship management record. This value is available in API version 67.0 and later.
  - **Scheduled** — Scheduled — The flow starts at the scheduled time. This value is available in API version 47.0 and later.
  - **Segment** — Segment — The flow runs at the scheduled time of a segment.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FlowRecordChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [FlowRecordOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [FlowRecordShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

