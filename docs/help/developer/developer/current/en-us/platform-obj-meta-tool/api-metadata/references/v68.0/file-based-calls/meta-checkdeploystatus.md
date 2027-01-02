---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86571caf6772c857a4fac072a85e7de14937983198e3e9e8bf491624aff49197
title: checkDeployStatus()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/file-based-calls/meta-checkdeploystatus.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-checkdeploystatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7dddc31d2afe378ae13fb0113efd9c03faf4b16c0ee007508208f48bdf8980ae
products:
  - Salesforce Platform
---

# `checkDeployStatus()`

Checks the status of declarative metadata call `deploy()`.

## Syntax



```nolang
 DeployResult = metadatabinding.checkDeployStatus(ID id, includeDetails boolean);
```

## Usage

`checkDeployStatus` is used as part of the process for deploying packaged or unpackaged components to an organization:

1.  Issue a `deploy()` call to start the asynchronous deployment. An [AsyncResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-asyncresult.md) object is returned. Note the value in the `id` field, and use it for the next step.
2.  Issue a `checkDeployStatus()` call in a loop until the `done` field of the returned [DeployResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-deployresult.md) contains `true`, which means that the call is completed. The [DeployResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-deployresult.md) object contains information about an in-progress or completed deployment started using the `deploy()` call. When calling `checkDeployStatus()`, pass in the `id` value from the [AsyncResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-asyncresult.md) object from the first step.

In API version 29.0, Salesforce improved the deployment status properties and removed the requirement to use `checkStatus()` after a `deploy()` call to get information about deployments. Salesforce continues to support the use of `checkStatus()` when using `deploy()` with API version 28.0 or earlier.

## Sample Code—Java

See the `deploy()` sample code for sample usage of this call.


## Arguments

### id

- **Type**: ID
- **Description**: ID obtained from an [AsyncResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-asyncresult.md) object returned by [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.md) or a subsequent [checkStatus()](https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-checkstatus.md) call.

### includeDetails

- **Type**: boolean
- **Description**: Sets the [DeployResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-deployresult.md) object to include [DeployDetails](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-deployresult.md) information ((`true`) or not (`false`). The default is `false`. Available in API version 29.0 and later.

## Response

[DeployResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-deployresult.md)
