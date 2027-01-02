---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 866cd9aa84b2b6a5dfda9a11c8b50f6e41a13975ea00201693b2fa990b32c38a
title: DeployCallback Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-metadata/deploycallback/apex-interface-metadata-deploycallback.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-metadata-deploycallback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 556f8e429b51bd8b91cb84f350bc7b1bb14f1e69aa958030b35f5f9514b34b73
products:
  - Salesforce Platform
---

# DeployCallback Interface

An interface for metadata deployment callback classes.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

You must provide a callback class for the asynchronous deployment of custom metadata through Apex. This class must implement the `Metadata.DeployCallback` interface.

Salesforce calls your `DeployCallback.handleResult()` method asynchronously once the queued deployment completes. Because the callback is called as asynchronous Apex after deployment, there may be a brief period where the deploy has completed, but your callback has not been called yet.

-   **[DeployCallback Methods](#deploycallback-methods)**  

-   **[DeployCallback Example Implementation](#deploycallback-example-implementation)**  


## DeployCallback Methods

The following are methods for `DeployCallback`.

-   **[handleResult(var1, var2)](#handleresultvar1-var2)**  


    Method that is called when the asynchronous deployment of custom metadata completes.


### handleResult(var1, var2)

Method that is called when the asynchronous deployment of custom metadata completes.

#### Signature

`public void handleResult(Metadata.DeployResult var1, Metadata.DeployCallbackContext var2)`



#### Parameters

-   **_var1_**:

    Type: [Metadata.DeployResult](https://developer.salesforce.com/docs/platform/apex-ref/references/deployresult/apex-class-metadata-deployresult.md#deployresult-class)

    The results of the asynchronous deployment.

-   **_var2_**:

    Type: [Metadata.DeployCallbackContext](https://developer.salesforce.com/docs/platform/apex-ref/references/deploycallbackcontext/apex-class-metadata-deploycallbackcontext.md#deploycallbackcontext-class)

    The context for the queued asynchronous deployment job.


#### Return Value

Type: void

## DeployCallback Example Implementation

This is an example implementation of the `Metadata.DeployCallback` interface.


```apex
public with sharing class MyCallback implements Metadata.DeployCallback {
    public void handleResult(Metadata.DeployResult result,
                             Metadata.DeployCallbackContext context) {
        if (result.status == Metadata.DeployStatus.Succeeded) {
            // Deployment was successful
        } else {
            // Deployment was not successful
        }
    }
}

```

The following example uses this implementation for a deployment.


```apex
// Setup callback and deploy
MyCallback callback = new MyCallback();
Metadata.Operations.enqueueDeployment(mdContainer, callback);

```

