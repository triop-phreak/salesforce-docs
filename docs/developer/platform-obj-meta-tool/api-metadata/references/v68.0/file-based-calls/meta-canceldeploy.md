---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04f6f77ae13b702801bc49ac8e58df5c5711dd29920337f6f0944665c20c8883
title: cancelDeploy()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/file-based-calls/meta-canceldeploy.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-canceldeploy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8411d7a1cad03b7ff46ee5d1e2c9ed53392e8a0a72d0093895708ebdba3d1aba
products:
  - Salesforce Platform
---

# `cancelDeploy()`

Cancels a deployment that hasn’t completed yet.

## Syntax



```nolang
CancelDeployResult = metadatabinding.cancelDeploy(string id)
```

## Usage

Use the `cancelDeploy()` operation to cancel a deployment in your org started by the [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.md) operation, which includes deployments started by the Lightning Platform Migration Tool and the Lightning Platform IDE. The deployment can be in a queue waiting to get started, or can be in progress. For API versions 65.0 and higher, deployments with a status of `Finalizing Deploy`, can't be cancelled. For API versions below 65.0, attempts to cancel a deployment may fail if the deployment has started committing data. Alternatively, it's possible that the cancellation will succeed, but data from the deployment is also committed.

This operation takes the ID of the deployment you want to cancel and returns a [CancelDeployResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-canceldeployresult.md) object. When the deployment is in the queue and hasn’t started yet, calling `cancelDeploy()` cancels the deployment immediately. When the deployment has started and is in progress, sometimes it doesn’t get canceled immediately, so call [checkDeployStatus()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-checkdeploystatus.md) to check the status of the cancellation.

Cancel a deployment using these steps.

1.  Obtain the ID of the deployment you want to cancel. For example, you can obtain the ID from the [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.md) call in the `AsyncResult` object [id](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-asyncresult.md#asyncresult) field. Alternatively, you can obtain the ID in the Salesforce user interface from Setup by entering `Deployment Status` in the `Quick Find` box, selecting **Deployment Status**, and then noting the ID of a deployment started by the API.
2.  Issue a `cancelDeploy()` call to start the cancellation process. This call returns a `CancelDeployResult` object.
3.  Check the value in the `done` field of the returned `CancelDeployResult`. If the `done` field value is `true`, the deployment has been canceled and you’re done. If the `done` field value is `false`, the cancellation is in progress. To check the cancellation status, follow these steps.

    1.  Call [checkDeployStatus()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-checkdeploystatus.md) using the deployment ID you obtained earlier.
    2.  In the returned [DeployResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-deployresult.md) object, check the `status` field. If the status is `Canceling`, the cancellation is still in progress, and repeat steps a and b. Otherwise, if the status is `Canceled`, the deployment has been canceled and you’re done.

The `deploy()` operation throws these API faults.

- INVALID_ID_FIELD with the message `Invalid deploy ID`

  - : The specified ID argument doesn't correspond to a valid deployment.

- INVALID_ID_FIELD with the message `Deployment already completed`

  - : The specified deployment has already completed.

- INVALID_ID_FIELD with the message `You cannot cancel the deployment while finalizing is in progress`

  - : The specified deployment can't be canceled. Applies to API version 65.0 and later.

## Version

Available in API version 30.0 and later.

## Permissions

Your client application must be logged in with the Modify Metadata Through Metadata API Functions or Modify All Data permission.

**note:** If a user requires access to metadata but not to data, enable the [Modify Metadata Through Metadata API Functions](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-metadata-perm.html) permission. Otherwise, enable the Modify All Data permission.

## Arguments

### id

- **Type**: [string](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/primitive_data_types.htm#i1435116)
- **Description**: The ID of the deployment to cancel.

## Response

[CancelDeployResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-canceldeployresult.md)

## Sample Code—Java

This sample shows how to cancel a deployment. The sample calls `cancelDeploy()` by passing it a given deployment ID. Next, it checks whether the cancellation has completed, and if not, calls `checkDeployStatus` in a loop.



```java
public void cancelDeploy(String asyncId) throws Exception {
    // Issue the deployment cancellation request
    CancelDeployResult result = metadataConnection.cancelDeploy(asyncId);

    // If the deployment cancellation completed, write a message to the output.
    if (result.isDone()) {
        System.out.println("Your deployment was canceled successfully!");
    }
    else {
        // The deployment cancellation is still in progress, so get a new status
        DeployResult deployResult = metadataConnection.checkDeployStatus(asyncId, false);

        // Check whether the deployment is done. If not done, this means
        // that the cancellation is still in progress and the status is Canceling.
        while (!deployResult.isDone()) {
            // Assert that the deployment status is Canceling
            assert deployResult.getStatus() == DeployStatus.Canceling;
            // Wait 2 seconds
            Thread.sleep(2000);
            // Get the deployment status again
            deployResult = metadataConnection.checkDeployStatus(asyncId, false);
        }

        // The deployment is done. Write the status to the output.
        // (When the deployment is done, the cancellation should have completed
        // and the status should be Canceled. However, in very rare cases,
        // the deployment can complete before it is canceled.)
        System.out.println("Final deploy status = >" + deployResult.getStatus());
    }
}
```
