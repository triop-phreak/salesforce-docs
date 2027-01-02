---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4870b68c811f57e4fb15e86e1ad61624c7f24e39039484e64ff3ea4492bb938b
title: SandboxProcessStage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects-general/tooling-api-objects-sandboxprocessstage.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-api-objects-sandboxprocessstage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31958d49d6f43e2ada314556ce729af6e1b7ee25e70228dc7cc15ce807e8afa1
products:
  - Salesforce Platform
---

# SandboxProcessStage

Represents the status and progress during a spectific stage for a SandboxProcess record.

Provides real time visibility into the status and progress of the sandbox copy so users can effectively plan and manage their development and testing activities.

This object is available in API version 66.0 and later.

## Supported SOAP Calls

`query()`, `retrieve()`

## Supported REST HTTP Methods

`GET`

## Fields

All fields are read only and represent the status and progress of the sandbox for monitoring purposes.

### SandboxProcess

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Indicates the sandbox process that this progress belongs to.
- **Relationship Name**: SandboxProcess
- **Relationship Type**: Lookup
- **Refers To**: SandboxProcess

### StageType

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Indicates the type of stage.

  Valid values:

  - `In Queue`
  - `Data Copy`
  - `Pending Activation`
  - `Activation`

- **Refers To**: SandboxProcess

### StageNumber

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Indicates the order of the stages.

  - `0`In Queue
  - `1`Data Copy
  - `2`Pending Activation
  - `3`Activation

### Status

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Indicates whether the stage has completed or not.

  Valid values:

  - `Pending`
  - `In Progress`
  - `Completed`

### StartTime

- **Type**: dateTime
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: When the stage's status goes into In Progress.

### EndTime

- **Type**: dateTime
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: When the stage's status goes into Completed.

### InfoLastUpdated

- **Type**: dateTime
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: When we last checked the internal system for progress information on this stage.

### CompletedWork

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Indicates the current amount of work completed.
- **Restrictions**: Only used for Data Copy and Activation.

### ActualTotalWork

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Indicates the verified amount of work to be completed. This number calculates continuously and may represent a partial amount while IsActualWorkFinal=false.
- **Restrictions**: Only used for Data Copy and Activation

### IsActualWorkFinal

- **Type**: boolean
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Default false, set to true after calculation of the actual work completes.

### EstimatedTotalWork

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: During the In Queue stage, this represents the number of sandboxes ahead of yours.

  During the Data Copy and Activation stages, this represents an estimation of work while IsActualWorkFinal=false. The estimation total derives this value from a prior sandbox copy and doesn't change throughout processing. This estimation isn't available if there's no prior copy.

## Usage

[SandboxInfo](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-sandboxinfo.md#sandboxinfo) represents a sandbox, and [SandboxProcess](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-sandboxprocess.md#sandboxprocess) represents the sandbox copy process, which occurs when you create a sandbox or refresh it. **SandboxProcessStage** represents the status and progress of a copy during a specific stage within the sandbox copy process.

## Creating a Sandbox

To enqueue a new sandbox:

- Create a SandboxInfo record.
- To find the status of a sandbox after it is enqueued, query SandboxProcess for a given `SandboxInfoId` field to find the latest SandboxProcess record. The value of `Completed` in `Status` indicates that the creation process is finished.

## Refreshing a Sandbox

To refresh a sandbox:

- To start a sandbox refresh, edit the SandboxInfo record.
- To find the status of a sandbox after it is enqueued, find the latest SandboxProcess record by querying SandboxProcess for a given `SandboxInfoId` value. The value of `Status` indicates the current state of the process.
- When the `Status` field value is `Pending Activation`, change the value of the `RefreshAction` field to either `ACTIVATE` or `DISCARD`.

## Deleting a Sandbox

To delete a sandbox, delete the SandboxInfo record that represents the sandbox. Deleting the SandboxInfo record deletes the sandbox and frees up a license.

## Checking Sandbox Progress

Each SandboxProcess record progresses through several stages represented by the `StageType` and `StageNumber` on the SandboxProcessStage record. The system updates progress details as the copy proceeds. For every stage, you can view specifics using the `Status`, `StartTime`, `EndTime`, and `InfoLastUpdated` fields.

If your sandbox status is suspended or stopped for more than 1 hour, contact Salesforce customer support.

While the system can't provide a time-based estimate, you can track your place in the queue or how much work exists and has been completed.

- During the In Queue stage, you can check your current place in the queue with the `EstimatedTotalWork` field.
- During the Data Copy and Activation stages, you can check how much work exists and has been completed to estimate copy completion with the `EstimatedTotalWork`, `ActualTotalWork`, and `CompletedWork` fields.

**note:** - If `IsActualWorkFinal` = _true_, then `ActualTotalWork` is a better representation of the total work required.
- If `IsActualWorkFinal` = _false_, then `EstimatedTotalWork` is a better representation of the total work required.
