---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 142d4a79ce251d79f6df352065bf8cf5ab9ebcfdb275edad0c71cd428fd1e280
title: checkStatus()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/utility-calls/meta-checkstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-checkstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c8c868d643b10a3bf3bb8f9ad49419df48f1be0372f545d67ae07de5f3b1062
products:
  - Salesforce Platform
---

# `checkStatus()`

Deprecated. Checks the status of asynchronous metadata calls `create()`, `update()`, or `delete()`, or the declarative metadata call `retrieve()`. This call is removed as of API version 31.0 and is available only in earlier versions.

**note:** Starting in API version 29.0, you no longer have to call [checkStatus()](#checkstatus) after a [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.md#deploy) call to get information about deployments. Similarly, starting in API version 31.0, you no longer have to call [checkStatus()](#checkstatus) after a [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.md#retrieve) call. The [checkStatus()](#checkstatus) call has been replaced by [checkDeployStatus()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-checkdeploystatus.md) and [checkRetrieveStatus()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-checkretrievestatus.md) for deploy and retrieve operations respectively.

## Syntax



```java
 AsyncResult[] = metadatabinding.checkStatus(ID[] ids);
```

## Usage

Use this call to check whether an asynchronous metadata call or declarative metadata call has completed.

## Version

This call is available only in API version 30.0 and earlier. This call isn’t available in API version 31.0 and later.

## Sample Code—Java

See [Step 3: Walk Through the Java Sample Code](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-quickstart-java-sample.html) for sample Java code using this call.


## Arguments

### ids

- **Type**: ID[]
- **Description**: Array of one or more IDs. Each ID is returned in an [AsyncResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-asyncresult.md) and corresponds to a component being created, updated, deleted, deployed, or retrieved.

## Response

[AsyncResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-asyncresult.md)[]
