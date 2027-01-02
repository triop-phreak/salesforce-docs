---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e7a8e5e030469766649129d4b91c448608b88a11a16718e09fd226c529b4eb0
title: CancelDeployResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/result-objects/meta-canceldeployresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-canceldeployresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 566aad380f6d47d374cef94125bbb814650df158c5ef8b22c2a536106bc2168d
products:
  - Salesforce Platform
---

# CancelDeployResult

Contains information about a deployment cancellation—whether the cancellation completed and the deployment ID.

The asynchronous metadata call [cancelDeploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-canceldeploy.md) returns a `CancelDeployResult` object.

## Version

Available in API version 30.0 and later.

`CancelDeployResult` has the following properties.

## Fields

### done

- **Type**: boolean
- **Description**: Indicates whether the deployment cancellation, which is started through `cancelDeploy()`, has completed (`true`) or not (`false`).

  When a deployment hasn’t started yet and is still in the queue, the deployment is canceled immediately with the `cancelDeploy()` call and this field returns `true`. Otherwise, this field returns `false` when the cancellation is in progress.

### id

- **Type**: ID
- **Description**: ID of the deployment being canceled.
