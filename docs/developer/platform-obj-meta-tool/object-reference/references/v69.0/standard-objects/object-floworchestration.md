---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02ec9e3e14f21b306bfe52adc67e275af61fab8c4e1e3178420521466f9d0fe1
title: FlowOrchestration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-floworchestration.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf1e97760927e72b5c0ff739fa61c534ce344cd4f32a6a62870da9a04f03da2a
products:
  - Salesforce Platform
---
# FlowOrchestration

Represents the details of an orchestration definition.

## Version

Introduced in API version 62.0.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`

## Fields

### ActiveVersionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the active orchestration version. This field is a relationship field.

This field is a relationship field.
- **Relationship name:** ActiveVersion
- **Relationship type:** relationship
- **Refers to:** [FlowOrchestrationVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestrationversion.html)

### ApiName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API name of the the orchestration.

### ApiVersion

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API version of the active orchestration or the last saved orchestration.

### AverageRunTime

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The average duration of an orchestration run that has completed without error.

### CompletionRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Description:** The percentage of the total number of orchestration runs that have completed without error.

### Description

- **Type:** textarea
- **Properties:** Nillable, Update
- **Description:** The description of the flow orchestration.

### FailedRunCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of orchestration runs that have failed.

### InstalledPackageName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API name of the installed package that the orchestration is a part of.

### IsCitizenEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the orchestration can be modified by non-admins. Valid value is False.

The default value is `false`.
- **Default value:** false

### IsOverridable

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the orchestration that's part of a managed package is overridable.

The default value is `false`.
- **Default value:** false

### IsTemplate

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the orchestration record is a template.

The default value is `false`.
- **Default value:** false

### ManageableState

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Specifies the managable state of the orchestration that's contained in a package.
- **Possible values:**
  - **beta** — beta — Managed-Beta
  - **deleted** — deleted — Managed-Proposed-Deleted
  - **deprecated** — deprecated — Managed-Proposed-Deprecated
  - **deprecatedEditable** — deprecatedEditable — SecondGen-Installed-Deprecated
  - **installed** — installed — Managed-Installed
  - **installedEditable** — installedEditable — SecondGen-Installed-Editable
  - **released** — released — Managed-Released
  - **unmanaged** — unmanaged

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort, Update
- **Description:** The label of the orchestration.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix associated with the orchestration record.

### OrchestrationDefinition

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Represents the orchestration definition.

### OrchestrationLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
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

### RunCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of orchestration runs that have been started across all orchestration versions.

### SourceTemplateId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the template that the orchestration was created from.

This field is a relationship field.
- **Relationship name:** SourceTemplate
- **Relationship type:** relationship
- **Refers to:** [FlowOrchestration](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestration.html)

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status of the record.
- **Possible values:**
  - **Active** — Active
  - **Draft** — Draft — Inactive
  - **InvalidDraft** — InvalidDraft — Draft
  - **Obsolete** — Obsolete — Inactive
  - **UnderReview** — UnderReview — Under Review

### TriggerType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Specifies the trigger type for a record-triggered orchestration.
- **Possible values:**
  - **RecordAfterSave** — RecordAfterSave — Record—Run After Save

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FlowOrchestrationChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

