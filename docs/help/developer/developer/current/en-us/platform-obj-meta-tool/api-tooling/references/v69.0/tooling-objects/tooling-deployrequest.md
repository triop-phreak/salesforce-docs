---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2526e0a6aa78cd7e63a502cd3a531982af6e78f8896379794054a0a5b9792922
title: DeployRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-deployrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-deployrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a340838e38f80a5cd46c509bd5ffdaafce26482b1b6d416eb8fdedd3fbd66fea
products:
  - Salesforce Platform
---
# DeployRequest

Uses file representations of metadata components to create, update, or delete those components in a Salesforce org.

## Version

Introduced in API version 49.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Special Access Rules
- Your client application must be logged in with the Modify Metadata Through Metadata API Functions OR Modify All Data permission.

  **note:** If a user requires access to metadata but not to data, enable the [Modify Metadata Through Metadata API Functions](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_modify_metadata_perm.htm) permission. Otherwise, enable the Modify All Data permission.

## Fields

### AllowMissingFiles

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** If files that are specified in package.xml are not in the .zip file, specifies whether a deployment can still succeed (true) or not (false).Do not set this argument to true for deployment to production orgs.

The default value is false.
- **Default value:** false

### AutoUpdatePackage

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** If a file is in the .zip file but not specified in package.xml, specifies whether the file is automatically added to the package (true) or not (false). A retrieve() is issued with the updated package.xml that includes the .zip file. Do not set this argument to true for deployment to production orgs.

The default value is false.
- **Default value:** false

### CanceledById

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user who canceled the deployment. This is a relationship field.
- **Relationship name:** CanceledBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-user.html)

### ChangeSetName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Specifies the name of the change set for the deployment.

### CheckOnly

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this deployment is being used to check the validity of the deployed files without making any changes in the organization (true) or not (false). A check-only deployment does not deploy any components or change the organization in any way.

The default value is false.
- **Default value:** false

### CompletedDate

- **Type:** datetime
- **Required:** No
- **Properties:** Filter, Nillable, Sort
- **Description:** Timestamp for when the deployment process ended.

### ErrorMessage

- **Type:** string
- **Required:** No
- **Properties:** Filter, Nillable, Sort
- **Description:** Message corresponding to the values in the ErrorStatusCode field, if any.

### ErrorStatusCode

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** If an error occurred during the deploy() call, a status code is returned, and the message corresponding to the status code is returned in the ErrorMessagefield.For a description of each StatusCode value, see “StatusCode” in the [SOAP API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_quickstart_intro.htm).

### IgnoreWarnings

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Specifies whether a deployment should continue even if the deployment generates warnings (true) or not (false).Do not set this argument to true for deployments to production organizations.

The default value is false.
- **Default value:** false

### NumberComponentErrors

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of components that generated errors during this deployment.

### NumberComponentsDeployed

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of components deployed in the deployment process. Use this value with the NumberComponentsTotal value to get an estimate of the deployment’s progress.

### NumberComponentsTotal

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total number of components in the deployment. Use this value with the NumberComponentsDeployed value to get an estimate of the deployment’s progress.

### NumberFiles

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0

### NumberTestErrors

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of Apex tests that have generated errors during this deployment.

### NumberTestsCompleted

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of completed Apex tests for this deployment. Use this value with the NumberTestsTotal value to get an estimate of the deployment’s test progress.

### NumberTestsTotal

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total number of Apex tests for this deployment. Use this value with the NumberTestsCompleted value to get an estimate of the deployment’s test progress. The value in this field is not accurate until the deployment has started running tests for the components being deployed.

### PurgeOnDelete

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether to purge on delete (true) or not (false).

The default value is false.
- **Default value:** false

### RollbackOnError

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether any failure causes a complete rollback (true) or not (false). If false, whatever set of actions can be performed without errors are performed, and errors are returned for the remaining actions.

This parameter must be set to true if you are deploying to a production organization.

The default value is false.
- **Default value:** false

### RunTestsEnabled

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether Apex tests were run as part of this deployment (true) or not (false). Tests are either automatically run as part of a deployment or can be set to run in DeployOptions for the deploy() call. For information on when tests are automatically run, see Running Tests in a Deployment.

The default value is false.
- **Default value:** false

### SinglePackage

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether to deploy as a single package (true) or not (false)

The default value is false.
- **Default value:** false

### StartDate

- **Type:** datetime
- **Required:** No
- **Properties:** Filter, Nillable, Sort
- **Description:** Timestamp for when the deployment process began.

### StateDetail

- **Type:** string
- **Required:** No
- **Properties:** Filter, Nillable, Sort
- **Description:** Indicates which component is being deployed or which Apex test class is running.

### Status

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The current state of the deployment.
- **Possible values:**
  - **Pending** — Pending
  - **InProgress** — InProgress
  - **Finalizing** — Finalizing
  - **FinalizingFailed** — FinalizingFailed
  - **Succeeded** — Succeeded
  - **SucceededPartial** — SucceededPartial
  - **Failed** — Failed
  - **Canceling** — Canceling
  - **Canceled** — Canceled

### TestLevel

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates which tests to run.
- **Possible values:**
  - **NoTestRun** — NoTestRun
  - **RunSpecifiedTests** — RunSpecifiedTests
  - **RunLocalTests** — RunLocalTests
  - **RunAllTestsInOrg** — RunAllTestsInOrg
  - **RunRelevantTests** — RunRelevantTests

### Type

- **Type:** picklist
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** The type of deployment to perform.
- **Possible values:**
  - **Api** — Api (default)
  - **Changeset** — Changeset
  - **ApexApi** — ApexApi
  - **Api (default)** — Api (default)
- **Default value:** Api

### ZipSize

- **Type:** long
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0

