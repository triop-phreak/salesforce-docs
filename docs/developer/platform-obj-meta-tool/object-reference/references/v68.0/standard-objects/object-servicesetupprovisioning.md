---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ce60a8bd5b0df2f23ba662c96ab47e4e6400def2216121b6cf7926f11d0d5b9
title: ServiceSetupProvisioning
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-servicesetupprovisioning.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicesetupprovisioning.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f872d359ee11893808b38a00cc88c690823b415d4e304dad956f9dffb2d02ee
products:
  - Salesforce Platform
---
# ServiceSetupProvisioning

Represents a task completed by the Service Setup Assistant.

## Version

Introduced in API version 52.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- ServiceSetupProvisioning is accessible only if the Service Setup Assistant is turned on. Users need the Customize Application permission to access it.

## Fields

### AttemptOrdinal

- **Type:** int
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0
- **Default value:** 1

### JobName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The name of a group of tasks completed by the Service Setup Assistant.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An automatically generated ID.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The status of the task being completed by the Service Setup Assistant.

Possible values are:

- `
- **Possible values:**
  - **Completed** — Completed — The task completed successfully.
  - **ExistingSetup** — ExistingSetup — The task couldn’t be completed due to conflicting configurations.
  - **FailedFatalError** — FailedFatalError — The task couldn’t be completed.
  - **InProgress** — InProgress — The task is in progress.
  - **PRE_CONDITION_NOT_MET** — PRE_CONDITION_NOT_MET — The task couldn’t be completed because one or more prerequisites weren’t met.
  - **VALIDATION_NOT_MET** — VALIDATION_NOT_MET — The task is considered as completed but the condition defined in the implementation was not true. No retry will be executed.

### TaskAction

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The action taken by the task.

Possible values are:

- `updatesOrgSettings`
- `updatesOrgValues`
- `sortApps`
- `setForecastingUserFeatureLicense`
- `recalculatePermissionSetGroup`
- `deploysMetadata`
- `createsSetupEntityAccess`
- `clearGuidanceCenterCache`
- `callsConnectApi`
- `assignsPermissionSets`
- `assignsPermissionSetGroups`

### TaskActionContext

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Additional details about the `TaskAction` parameter, including how much of the action has been processed.

### TaskContext

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The description of the changes included in the task.

### TaskName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the task.

