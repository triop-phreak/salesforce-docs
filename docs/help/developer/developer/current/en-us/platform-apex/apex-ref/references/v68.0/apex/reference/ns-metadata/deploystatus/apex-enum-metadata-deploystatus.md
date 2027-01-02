---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a6018e96e4aed4b8f399b9b0720585b6ed875b53af687323f56291f40243d41
title: DeployStatus Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-metadata/deploystatus/apex-enum-metadata-deploystatus.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-metadata-deploystatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1eba3a950e8f1ab60190c206e06da40983b3748cb78b9ed0d01be6bf13dae425
products:
  - Salesforce Platform
---

# DeployStatus Enum

The result status of a deployment.

## Usage

`Metadata.DeployResult.status` uses this enum to describe the results of the deployment.

## Enum Values

The following are the values of the `Metadata.DeployStatus` enum.

|Value|Description|
|-----|-----------|
|`Canceled`|The queued deployment was canceled.|
|`Canceling`|The queued deployment is being canceled.|
|`Failed`|The deployment failed.|
|`FinalizingDeploy`|The deployment has started, and is in the finalizing state. Deployments in the state can't be canceled.|
|`FinalizingDeployFailed`|The deployment failed during the finalizing state.|
|`InProgress`|The deployment has been started and is in progress.|
|`Pending`|The deployment has been queued but not started.|
|`Succeeded`|The deployment succeeded.|
|`SucceededPartial`|The deployment succeeded, but some components might not have been successfully deployed. Check `Metadata.DeployResult` for more details.|

