---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 214b03ef625fff956da96a0649cfe8b1b3b2e8416f92182185d5753bd97523a6
title: DevopsEnvDeployment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-devopsenvdeployment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsenvdeployment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b121e1e01fd58935939006f3c1de1ea8bb163e66f756ac4eb599c6b16de2bc6
products:
  - Salesforce Platform
---

# DevopsEnvDeployment

Represents a record created during the promotion or deployment process to track deployment actions, status, and associated details within a Lifecycle Center pipeline.

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### BackSyncStageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the pipeline stage from which changes are back-synced to a development environment. This is a relationship field.
- **Relationship name:** BackSyncStage
- **Relationship type:** relationship
- **Refers to:** [DevopsPipelineStage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelinestage.html)

### CheckDeployCompletionDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when a validate-only deployment completed.

### CheckDeployDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when a validate-only deployment started.

### CheckDeployRequestInfoId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the DevopsRequestInfo record tracking the status of the deployment. This is a relationship field.
- **Relationship name:** CheckDeployRequestInfo
- **Relationship type:** relationship
- **Refers to:** [DevopsRequestInfo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsrequestinfo.html)

### CheckDeployStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The current status of the deployment. The default value is NEW.
- **Possible values:**
  - **CANCELLED** — CANCELLED
  - **ERROR** — ERROR
  - **FINALIZING** — FINALIZING
  - **INTERRUPTED** — INTERRUPTED
  - **IN_PROGRESS** — IN_PROGRESS
  - **NEW** — NEW
  - **SUCCESS** — SUCCESS

### DeployCompletionDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the deployment operation completed.

### DeployRequestInfoId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the DevopsRequestInfo record tracking the status of the full deployment. This is a relationship field.
- **Relationship name:** DeployRequestInfo
- **Relationship type:** relationship
- **Refers to:** [DevopsRequestInfo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsrequestinfo.html)

### DeployStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The current status of the deployment operation. The default value is NEW.
- **Possible values:**
  - **CANCELLED** — CANCELLED
  - **ERROR** — ERROR
  - **FINALIZING** — FINALIZING
  - **INTERRUPTED** — INTERRUPTED
  - **IN_PROGRESS** — IN_PROGRESS
  - **NEW** — NEW
  - **SUCCESS** — SUCCESS

### DeploymentDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the deployment started.

### DeploymentIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** A unique identifier for the deployment.

### DevopsPipelnStgPromId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the associated pipeline stage promotion record. This is a relationship field.
- **Relationship name:** DevopsPipelnStgProm
- **Relationship type:** relationship
- **Refers to:** [DevopsPipelnStgProm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelnstgprom.html)

### EndRevisionCounter

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The revision counter value representing the end state of the source control after this deployment.

### IsCheckDeploy

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this is a validate-only deployment. The default value is false.
- **Default value:** false

### IsFullDeploy

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether all changes in the branch is deployed instead of just the changes. The default value is false.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the environment deployment record.

### RunTests

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A comma-separated list of specific Apex tests to run if TestLevel is set to `RunSpecifiedTests`.

### SelectedWorkItemIds

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### StartRevisionCounter

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The revision counter value representing the starting state of the source control before this deployment.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The overall status of the deployment operation. The default value is NEW.

### SwapStageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the pipeline stage associated with the replace environment operation. This is a relationship field.
- **Relationship name:** SwapStage
- **Relationship type:** relationship
- **Refers to:** [DevopsPipelineStage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelinestage.html)

### TargetDeployOrgId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the target DevopsEnvironment where the change is deployed. This is a relationship field.
- **Relationship name:** TargetDeployOrg
- **Relationship type:** masterdetail
- **Refers to:** [DevopsEnvironment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsenvironment.html)

### TestLevel

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies which Apex tests to run during the deployment. The default value is Default.
- **Possible values:**
  - **Default** — Default — No tests in sandboxes; all local tests in production.
  - **NoTestRun** — NoTestRun — No tests are run.
  - **RunAllTestsInOrg** — RunAllTestsInOrg — All tests in the org are run, including those from installed packages.
  - **RunLocalTests** — RunLocalTests — All tests in the org are run, excluding those from installed packages.
  - **RunSpecifiedTests** — RunSpecifiedTests — Only the tests specified in the RunTests field are run.

## Usage

Validate-only deployment is not supported in the Lifecycle Center.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DevopsEnvDeployementHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

