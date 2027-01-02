---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5538d715e046143417b528fe2214f0147011ab4b35fd9f8842173105cfcc5db6
title: FlowRecordVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-flowrecordversion.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecordversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a05f68f4f7eb813edd7eb0aa9f63005adf68a499134af0e0167663a739012bc
products:
  - Salesforce Platform
---
# FlowRecordVersion

Represents the version of a flow.

## Version

Introduced in API version 58.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### AccessType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 67.0

### ActivatedById

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** The ID of the user that activated the flow.

This field is a relationship field.
- **Relationship name:** ActivatedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ActivatedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** The date and time when the flow was activated.

### ApiVersion

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** The API version of the flow record version.

### AreMetricsLoggedToDataCloud

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 63.0
- **Description:** Indicates whether this flow’s metrics are logged in Data Cloud. The default value is false.
- **Default value:** false

### Builder

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** The name of the tool that created this flow. Valid values are:

- `Cloud Flow Designer`
- `Flow Builder`
- `Swing Designer`

This field is available in API version 61.0 and later.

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
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0
- **Description:** The ID of the data space for this flow record version.

This field is a relationship field.
- **Relationship name:** DataSpace
- **Relationship type:** relationship
- **Refers to:** DataSpace

### Description

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 61.0
- **Description:** The description of the flow record version.

### Entries

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** The number of entries in this flow. To use this field, your org must use Salesforce Enterprise and Unlimited Editions with Marketing Cloud Growth Edition.

### Errors

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** The number of errors in this flow. To use this field, your org must use Salesforce Enterprise and Unlimited Editions with Marketing Cloud Growth Edition.

### Exits

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** The number of exits from this flow. To use this field, your org must use Salesforce Enterprise and Unlimited Editions with Marketing Cloud Growth Edition.

### FlowRecordId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the parent flow running this version.

This field is a relationship field.
- **Relationship name:** FlowRecord
- **Relationship type:** masterdetail
- **Refers to:** [FlowRecord](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecord.html)

### FlowType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 60.0
- **Description:** The label of a flow type. `FlowType` consolidates `ProcessType` and `TriggerType` into one field. `FlowType` is used with permissions, so admins can control access to each flow type.
- **Possible values:**
  - **Action Cadence Step Screen Flow** — Action Cadence Step Screen Flow — Launches from a cadence step. This type of flow collects or displays information and requires user interaction.
  - **Activation-Triggered Autolaunched Flow** — Activation-Triggered Autolaunched Flow — Launches when an activation is published. This type of flow runs in the background without user interaction. This value is available in API version 64.0 and later.
  - **Action Plan Autolaunched Flow** — Action Plan Autolaunched Flow — Launches an action plan task from an action plan when conditions in the associated action plan template process are met. This type of flow runs in the background without user interaction.
  - **Admin Automation Event-Triggered Flow** — Admin Automation Event-Triggered Flow — Launches when invoked by Apex, processes, REST API, and more. This type of flow runs in the background without user interaction. This value is available in API version 64.0 and later.
  - **Agentic Guided Experience Background Flow** — Agentic Guided Experience Background Flow — Creates, retrieves, updates, or deletes records. This autolaunched flow runs in the background. This value is available in API version 65.0 and later.
  - **Agentic Guided Experience Orchestration Flow** — Agentic Guided Experience Orchestration Flow — Launches when a mobile worker invokes it from the Field Service mobile app. With Agentic Guided Experience, configure the mobile experience to follow a tailored work completion process. This value is available in API version 65.0 and later.
  - **Agentic Guided Experience Screen Data Flow** — Agentic Guided Experience Screen Data Flow — Retrieve records for use throughout AGX Screen and AGX Orchestration flows. This autolaunched flow runs in the background. This value is available in API version 65.0 and later.
  - **Agentic Guided Experience Screen Flow** — Agentic Guided Experience Screen Flow — A screen flow that can launch from an interactive step on an AGX orchestration flow. This value is available in API version 65.0 and later.
  - **Autolaunched Approval Orchestration** — Autolaunched Approval Orchestration — Launches when invoked by Apex, REST API, custom buttons, or custom links. An approval orchestration lets you create a multi-step, multi-user approval process.
  - **Autolaunched No Trigger Flow** — Autolaunched No Trigger Flow — Launches when invoked by processes or code such as Apex and REST API. This type of flow runs in the background without user interaction.
  - **Autolaunched No Trigger Orchestration** — Autolaunched No Trigger Orchestration — Launches when invoked by Apex, REST API, custom buttons, or custom links. An orchestration lets you create a multi-step, multi-user process.
  - **Automation Event-Triggered Flow** — Automation Event-Triggered Flow — Launches when invoked by Apex, processes, REST API, and more. This type of flow runs in the background without user interaction. This value is available in API version 64.0 and later.

Launches when an automation event is received. This type of flow runs in the background without user interaction.
  - **Broadcast Flow** — Broadcast Flow — Launches when referenced by Apex, REST API, or subflow element. This value is available in API version 65.0 and later.
  - **Cart Async Autolaunched Flow** — Cart Async Autolaunched Flow — Launches when invoked by a cart change, such as an Add to Cart. This type of flow runs in the background without user interaction.
  - **Checkout Screen Flow** — Checkout Screen Flow — Create a screen flow that implements a Commerce Cloud checkout process. This type of flow collects or displays information and requires user interaction.
  - **CMS Workflow Orchestration Autolaunched** — CMS Workflow Orchestration Autolaunched — Launches when invoked from the Workflows component in a CMS workspace. This type of orchestration lets you create a multi-step, multi-user process to create, edit, organize, and manage digital content from a centralized location.
  - **Contact Request Screen Flow** — Contact Request Screen Flow — Launches when invoked by a customer, allowing them to enter contact details into a self-service form. This type of flow collects or displays information and requires user interaction.
  - **Customer Lifecycle Record-Triggered After Save Flow** — Customer Lifecycle Record-Triggered After Save Flow — Launches after a customer lifecycle map is saved and changes records related to the triggering record. This type of flow runs in the background without user interaction.
  - **Data Cloud Data Change Flow** — Data Cloud Data Change Flow — Launches when a record from a Data Cloud data model object or a calculated insight object is changed and meets the specified conditions. This type of flow runs in the background without user interaction.
  - **Data Graph-Triggered Flow** — Data Graph-Triggered Flow — Launches when conditions are met in the specified data graph field. This type of flow runs in the background without user interaction. This value is available in API version 64.0 and later.
  - **Data Graph-Triggered Flow v0** — Data Graph-Triggered Flow v0 — Launches when conditions are met in the specified data graph field. This type of flow runs in the background without user interaction.
  - **Digital Form Screen Flow** — Digital Form Screen Flow — Launches from app extensions. This type of flow collects or displays information and requires user interaction.
  - **Discovery Framework Data Capture Screen Flow (Beta)** — Discovery Framework Data Capture Screen Flow (Beta) — Launches when invoked by a user on a mobile device and presents assessment questions from Discovery Framework. This type of flow collects or displays information and requires user interaction.
  - **Employee Service Catalog Item Screen Flow** — Employee Service Catalog Item Screen Flow — Launches when invoked by a user and allows them to browse and order items from the Employee Service Catalog. This type of flow collects or displays information and requires user interaction.
  - **Evaluation Autolaunched Flow** — Evaluation Autolaunched Flow — Launches when invoked by an orchestration to evaluate custom criteria for a stage or step. To indicate that the criteria are met, set the output variable `isOrchestrationConditionMet` to `true`. This type of flow runs in the background without user interaction.
  - **Enterprise Scale External System Change-Triggered Flow** — Enterprise Scale External System Change-Triggered Flow — Reserved for future use.
  - **External System Change-Triggered Flow Approval Process** — External System Change-Triggered Flow Approval Process — Launches when data changes in a supported external system. A flow approval process lets you create a multi-step, multi-user approval process. This value is available in API version 65.0 and later.
  - **External System Change-Triggered Orchestration** — External System Change-Triggered Orchestration — Launches when data changes in a supported external system. An orchestration lets you create a multi-step, multi-user process. This value is available in API version 65.0 and later.
  - **External System Change-Triggered Flow** — External System Change-Triggered Flow — Launches when an event is received from an external system. This type of flow runs in the background without user interaction.
  - **Event-Driven Flow** — Event-Driven Flow — Launches when an event is received. This type of flow runs in the background without user interaction.
  - **Field Service Mobile Screen Flow** — Field Service Mobile Screen Flow — Launches when invoked by a user in the Field Service mobile app. This type of flow collects or displays information and requires user interaction.
  - **Field Service Web Screen Flow** — Field Service Web Screen Flow — Launches from the Field Service app and lets users schedule, modify, or cancel an appointment in a web browser. This type of flow requires user interaction.
  - **Form-Triggered Flow** — Form-Triggered Flow — Launches when a web visitor submits a marketing form. This type of flow runs in the background without user interaction. This value is available in API version 64.0 and later.
  - **Form-Triggered Flow v0** — Form-Triggered Flow v0 — Launches when a web visitor submits a marketing form. This type of flow runs in the background without user interaction.
  - **Identity User Registration Autolaunched Flow** — Identity User Registration Autolaunched Flow — Launches when a user logs in via a single sign-on process that uses the authentication provider framework. After the third-party identity provider authenticates the user, the flow creates a user or updates an existing user. This type of flow runs in the background without user interaction. This value is available in API version 64.0 and later.
  - **Indicator Result Screen Flow** — Indicator Result Screen Flow — Launches a screen flow when initiated by a user to calculate and create indicator results for a selected indicator performance period.
  - **Individual-Object Linking Screen Flow** — Individual-Object Linking Screen Flow — Launches when invoked by an agent to link a record like a case or messaging session to a contact, lead, person account, or employee. This type of flow collects or displays information and requires user interaction.
  - **Login Screen Flow** — Login Screen Flow — Launches when a user tries to log in to Salesforce. This type of flow extends Salesforce's default authentication process by sending users with certain profiles through a flow when they log in and requires user interaction.
  - **Loyalty Management Autolaunched Flow** — Loyalty Management Autolaunched Flow — Launches when invoked by a loyalty program process, and contains Assignment, Decision, and Action elements. The Action element in this type of flow supports Apex and quick actions. This type of flow runs in the background without user interaction.
  - **Managed Content Autolaunched Flow** — Managed Content Autolaunched Flow — Launches when invoked by the ManagedContentRelease translator. This type of flow runs in the background without user interaction.
  - **Mortgage Lending Screen Flow** — Mortgage Lending Screen Flow — Launches when invoked by a user and allows them to provide Financial Service Cloud mortgage application details. This type of flow requires user interaction.
  - **On-Demand Flow** — On-Demand Flow — Launches when referenced by the REST API. This autolaunched flow runs asynchronously in the background. This value is available in API version 65.0 and later.
  - **Platform Event Triggered Flow** — Platform Event Triggered Flow — Launches when a platform event occurs. This type of flow runs in the background without user interaction.
  - **Process Builder Autolaunched Process** — Process Builder Autolaunched Process — Launched when invoked from a Process Builder process. This type of flow runs in the background without user interaction.
  - **Process Builder Custom Event Process** — Process Builder Custom Event Process — A process created in Process Builder that launches when a custom event message is received. This type of process runs in the background without user interaction.
  - **Process Builder Workflow** — Process Builder Workflow — Launches when a record is created or updated. This type of process runs in the background without user interaction.
  - **Prompt Template Capability-Triggered Flow** — Prompt Template Capability-Triggered Flow — Launches from a prompt template. This type of flow adds prompt instructions to the associated prompt template and runs in the background without user interaction.
  - **Recommendation Strategy Autolaunched Flow** — Recommendation Strategy Autolaunched Flow — Build a personalized list of recommendations. When a recommendation is selected, it launches its assigned flow. Used by Einstein Next Best Action. Show recommendations in Lightning App Builder with the Einstein Next Best Action component and in Experience Builder with the Suggested Actions component.
  - **Record-Triggered After Save Flow** — Record-Triggered After Save Flow — Launches after a record is created or updated and has been saved. This type of flow can make changes only to records related to the triggering record and runs in the background without user interaction.
  - **Record-Triggered After Save Orchestration** — Record-Triggered After Save Orchestration — Launches when a record is created or updated. An orchestration lets you create a multi-step, multi-user process. This type of flow runs in the background without user interaction.
  - **Record-Triggered Before Delete Flow** — Record-Triggered Before Delete Flow — Launches when a record is deleted. This type of flow runs in the background without user interaction.
  - **Record-Triggered Before Save Flow** — Record-Triggered Before Save Flow — Launches after a record is created or updated, but hasn't been saved. This type of flow can make changes only to the triggering record and runs in the background without user interaction.
  - **Routing Autolaunched Flow** — Routing Autolaunched Flow — Launches when a customer initiates a chat, voice, or messaging conversation and routes the work item to a queue, skill, agent, or bot. This type of flow runs in the background without user interaction.
  - **Schedule-Triggered Flow** — Schedule-Triggered Flow — Launches at a specified time and frequency for each record that meets the flow criteria. This type of flow runs in the background without user interaction.
  - **Scheduler Appointments Screen Flow** — Scheduler Appointments Screen Flow — Launches when invoked by a user and lets them schedule appointments in Salesforce Scheduler. This type of flow collects or displays information and requires user interaction.
  - **Screen Flow** — Screen Flow — Launches from Lightning pages, Experience Cloud sites, quick actions and more. This type of flow collects or displays information and requires user interaction.
  - **Segment-Triggered Flow** — Segment-Triggered Flow — Launches when activated or when scheduled for qualified Data Cloud segment members. This type of flow runs in the background without user interaction. This value is available in API version 64.0 and later.
  - **Segment-Triggered Flow v0** — Segment-Triggered Flow v0 — Launches when activated or when scheduled for qualified Data Cloud segment members. This type of flow runs in the background without user interaction.
  - **Survey Enrich Autolaunched Flow** — Survey Enrich Autolaunched Flow — Launches in the context of a survey response and can't execute without a corresponding survey. Use it to conditionally map a response to a record, create records, or send notifications. This type of flow runs in the background without user interaction.
  - **Survey Screen Flow** — Survey Screen Flow — Launches when invoked by an internal or external survey participant. This type of flow saves participant feedback as survey response records and requires user interaction.
  - **Transaction Security Autolaunched Flow** — Transaction Security Autolaunched Flow — Used by Condition Builder to declaratively build customized security policies to protect data. This type of flow runs in the background without user interaction.
  - **User Provisioning Screen Flow** — User Provisioning Screen Flow — Launches when invoked by a user and allows them to create a user account and link it to a third-party service or app. This type of flow requires user interaction.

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

### LastCheckedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 63.0

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the Flow Version.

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

### PausedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** The date and time the segment-triggered flow was paused.

### PausingUserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** The ID of the user who paused the segment-triggered flow.

This field is a relationship field.
- **Relationship name:** PausingUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ProgressStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The running status of the flow. Valid values are:

- `Canceled`— Specifies a flow that was deactivated by a user. The flow doesn’t process previously added records and no additional records are added to this flow.
- `Completed`— Indicates a flow that is complete. No additional records are eligible to be processed in this flow.
- `Draft`— Indicates a flow that is under construction and isn’t active yet. This status can be invalid because it needs additional information before a user can activate it.
- `Error`— Indicates a flow that has been deactivated because it encountered an error. When the error occurs, the error details are emailed to up to 5 users with the Manage Flows permission who most recently logged into Salesforce.
- `Finishing`— Indicates a flow that was deactivated by a user, but is finishing records previously added that are eligible to run to completion. No additional records are added to this flow.
- `InProgress`— Indicates a flow that is running or ready to run.
- `PreparingData`— Indicates a flow that is preparing the resources it requires to run. This process can take up to 2 hours.
- `Scheduled`— Indicates a flow scheduled to start on the date and time selected by the user.

### ReasonPaused

- **Type:** textarea
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** The reason the segment-triggered flow was paused.

### ResumedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** The date and time the segment-triggered flow resumed.

### ResumingUserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** The ID of the user who resumed the segment-triggered flow.

This field is a relationship field.
- **Relationship name:** ResumingUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### RunInMode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 61.0
- **Description:** The mode that the flow runs in.
- **Possible values:**
  - **DefaultMode** — DefaultMode — The flow record version runs in system or user context, depending on how the flow is launched.
  - **SystemModeWithSharing** — SystemModeWithSharing — The flow record version always runs in system mode with sharing. The flow respects org-wide default settings, role hierarchies, sharing rules, manual sharing, teams, and territories. But it doesn’t respect object permissions, field-level access, or other permissions of the running user.
  - **SystemModeWithoutSharing** — SystemModeWithoutSharing — The flow record version can access all data. In the UI, this value appears as System Context without Sharing—Access All Data. This value is available in API version 49.0 and later.

### ScheduledStartDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** The date and time the flow started.

### SourceTemplateId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** The ID of the template from which the current flow was created.

This field is a relationship field.
- **Relationship name:** SourceTemplate
- **Relationship type:** relationship
- **Refers to:** [FlowRecord](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecord.html)

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 61.0
- **Description:** The flow’s status.
- **Possible values:**
  - **Active** — Active
  - **Draft** — Draft
  - **InvalidDraft** — InvalidDraft
  - **Obsolete** — Obsolete
  - **UnderReview** — UnderReview — This value is available in API version 64.0 and later.

### Stopped

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 67.0

### TriggerObjectOrEventLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** The label of the object or platform event that triggers this flow.

### VersionNumber

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The version number of the flow version.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FlowRecordVersionChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 58.0.

