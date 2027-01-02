---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 620ea023b713d3e4fef2ab252782dc7ea91d43877bcb85b60c39c547cc518e3a
title: FlowOrchestrationVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-floworchestrationversion.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestrationversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5e6555291ea19e098a2f10f22bf939bd94ff478a386eec600e5633f5b2faccd
products:
  - Salesforce Platform
---
# FlowOrchestrationVersion

Represents the version of an orchestration.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### ActivatedById

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user that activated the orchestration.

This field is a relationship field.
- **Relationship name:** ActivatedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ActivatedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time when the orchestration was activated.

### ApiVersion

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The API version of this orchestration record version.

### Description

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The description of the flow orchestration version.

### FlowOrchestrationId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the parent orchestration running this version.

This field is a relationship field.
- **Relationship name:** FlowOrchestration
- **Relationship type:** masterdetail
- **Refers to:** [FlowOrchestration](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestration.html)

### InteractionDefVersionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** InteractionDefVersion
- **Relationship type:** relationship
- **Refers to:** InteractionDefinitionVersion

### IsOverridable

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the orchestration that's part of a managed package is overridable.

The default value is `false`.
- **Default value:** false

### IsTemplate

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the orchestration record version is a template.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The label of the orchestration.

### OrchestrationType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The orchestration's flow type. FlowType consolidates ProcessType and TriggerType into one field. FlowType is used with permissions, so admins can control access to each flow type.
- **Possible values:**
  - **OrchAutolnch** — OrchAutolnch — Autolaunched No Trigger Orchestration: Launches when invoked by Apex, REST API, custom buttons, or custom links. An orchestration lets you create a multi-step, multi-user process.
  - **OrchRecTrigAftSave** — OrchRecTrigAftSave — Record-Triggered After Save Orchestration: Launches when a record is created or updated. An orchestration lets you create a multi-step, multi-user process. This type of flow runs in the background without user interaction.
  - **CmsOrchAutolnch** — CmsOrchAutolnch — CMS Workflow Orchestration Autolaunched: Launches when invoked from the Workflows component in a CMS workspace. This type of orchestration lets you create a multi-step, multi-user process to create, edit, organize, and manage digital content from a centralized location

### OverriddenById

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the orchestration that's overriding the current orchestration.

This field is a relationship field.
- **Relationship name:** OverriddenBy
- **Relationship type:** relationship
- **Refers to:** [FlowOrchestration](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestration.html)

### OverriddenOrchestrationId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the orchestration that the current orchestration is overriding.

This field is a relationship field.
- **Relationship name:** OverriddenOrchestration
- **Relationship type:** relationship
- **Refers to:** [FlowOrchestration](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestration.html)

### RunInMode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The mode that the orchestration runs in.
- **Possible values:**
  - **DefaultMode** — DefaultMode — The orchestration version runs in system or user context, depending on how the orchestration is launched.
  - **SystemModeWithSharing** — SystemModeWithSharing — The orchestration version always runs in system mode with sharing. The orchestration respects org-wide default settings, role hierarchies, sharing rules, manual sharing, teams, and territories. But it doesn’t respect object permissions, field-level access, or other permissions of the running user.
  - **SystemModeWithoutSharing** — SystemModeWithoutSharing — The orchestration version can access all data. In the UI, this value appears as System Context without Sharing—Access All Data.

### SourceTemplateId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** SourceTemplate
- **Relationship type:** relationship
- **Refers to:** [FlowOrchestration](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestration.html)

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The ID of the template that the orchestration was created from. This is a relationship field.(Refers to Orchestration Record).
- **Possible values:**
  - **Active** — Active
  - **Draft** — Draft — Inactive
  - **InvalidDraft** — InvalidDraft — Draft
  - **Obsolete** — Obsolete — Inactive
  - **UnderReview** — UnderReview — Under Review

### TriggerObjectOrEventLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The label of the object or platform event that triggers this flow.

### VersionNumber

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The version number of the orchestration version.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FlowOrchestrationVersionChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

