---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae1bf94214dc948f971ca940e37ec222e0414670ee9ca6434e305ed34fee3869
title: FunctionCallback Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-functions/functioncallback/apex-interface-functions-functioncallback.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-functions-functioncallback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96f6adf747bcc2a470cb2abce7a782cbf38d76632b99167ee308923c2a9158af
products:
  - Salesforce Platform
---

# FunctionCallback Interface

Represents the callback Salesforce calls when an asynchronous, queued Function invocation has completed.

## Namespace

[functions](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-functions.md)

## Usage

When invoking Functions asynchronously via `Function.invoke(payload, callback)`, you provide your own class that implements FunctionCallback.

-   **[FunctionCallback Methods](#functioncallback-methods)**  

-   **[FunctionCallback Example Implementation](#functioncallback-example-implementation)**  


## FunctionCallback Methods

The following are methods for `FunctionCallback`.

-   **[handleResponse(var1)](#handleresponsevar1)**  


    Called when an asynchronous Function invocation has completed.


### handleResponse(var1)

Called when an asynchronous Function invocation has completed.

#### Signature

`public void handleResponse(functions.FunctionInvocation var1)`



#### Parameters

-   **_var1_**: Type: [functions.FunctionInvocation](https://developer.salesforce.com/docs/platform/apex-ref/references/functioninvocation/apex-interface-functions-functioninvocation.md#functioninvocation-interface) The result parameter contains JSON response information and error information.

#### Return Value

Type: void

## FunctionCallback Example Implementation

This is an example implementation of the `functions.FunctionCallback` interface.


```apex
public with sharing class MyCallback
  implements functions.FunctionCallback {
    public void handleResponse(functions.FunctionInvocation result) {
      // Handle result of function invocation
      String jsonResponse = result.getResponse();
      System.debug('Got response ' + jsonResponse);
      JSONParser parser = JSON.createParser(jsonResponse);
      // Process JSON using your own data class...
    }
}
```

The following example uses this implementation when invoking a Function asynchronously:


```apex
myFunction.invoke('{ "accountName" : "Acct", "contactName" : "MyContact", "opportunityName" : "Oppty" }', new MyCallback());
```

