---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dda6fb4c107acbac4b6f7bdadcf3d083493bf2a49b382aa52589c5bc47fae060
title: DeployCallbackContext Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-metadata/deploycallbackcontext/apex-class-metadata-deploycallbackcontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-deploycallbackcontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5fe51d5c907c5810127e89b85dbbbc9e35c4401791c21c1bf1b07416619a35fb
products:
  - Salesforce Platform
---

# DeployCallbackContext Class

Represents context information for a deployment job.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

After an asynchronous metadata deployment finishes, Salesforce provides an instance of`Metadata.DeployCallbackContext` in an asynchronous call to your implementation of `handleResult()` in your [`Metadata.DeployCallback`](https://developer.salesforce.com/docs/platform/apex-ref/references/deploycallback/apex-interface-metadata-deploycallback.md#deploycallback-interface) class.

## Example


```apex

public void handleResult(Metadata.DeployResult result,
                         Metadata.DeployCallbackContext context) {
  // Check the callback job ID for the deployment
  Id jobId = context.getCallbackJobId();
  // ...process the results...
}

```

-   **[DeployCallbackContext Methods](#deploycallbackcontext-methods)**  


## DeployCallbackContext Methods

The following are methods for `DeployCallbackContext`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.DeployCallbackContext`.

-   **[getCallbackJobId()](#getcallbackjobid)**  


    Gets the asynchronous Apex job ID for the callback job.


### clone()

Makes a duplicate copy of the `Metadata.DeployCallbackContext`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

### getCallbackJobId()

Gets the asynchronous Apex job ID for the callback job.

#### Signature

`public Id getCallbackJobId()`



#### Return Value

Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

