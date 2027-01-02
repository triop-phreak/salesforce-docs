---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2291c4b8e82fdbf1739c20ec7ad820a2119727867b6c2eff55d9ba11614ac1d
title: FunctionInvocationError Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-functions/functioninvocationerror/apex-interface-functions-functioninvocationerror.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-functions-functioninvocationerror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4936b5ffa2a74fc519370a9b3f87cd90021e9ce98f90f7f58783387dd06dfa99
products:
  - Salesforce Platform
---

# FunctionInvocationError Interface

Use FunctionInvocationError to get detailed error information about a failed Function invocation.

## Namespace

[functions](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-functions.md)

## Usage

FunctionInvocationError contains various error information such as the error message at the time of the error.

-   **[FunctionInvocationError Methods](#functioninvocationerror-methods)**  

-   **[FunctionInvocationError Example Implementation](#functioninvocationerror-example-implementation)**  


## FunctionInvocationError Methods

The following are methods for `FunctionInvocationError`.

-   **[getMessage()](#getmessage)**  


    Returns the error message from a Function invocation error.

-   **[getType()](#gettype)**  


    Returns the error type for FunctionInvocationError.


### getMessage()

Returns the error message from a Function invocation error.

#### Signature

`public String getMessage()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getType()`

Returns the error type for FunctionInvocationError.

#### Signature

`public functions.FunctionErrorType getType()`



#### Return Value

Type: [functions.FunctionErrorType](https://developer.salesforce.com/docs/platform/apex-ref/references/functionerrortype/apex-enum-functions-functionerrortype.md)

## FunctionInvocationError Example Implementation

This is an example implementation of the `functions.FunctionInvocationError` interface.


```apex
public with sharing class MyFunctionInvocationError
  implements functions.FunctionInvocationError {
      public String getMessage() {
          return 'Mock error message for testing';
      }
      public functions.FunctionErrorType getType() {
          return functions.FunctionErrorType.FUNCTION_EXCEPTION;
      }
}
```

This example tests the implementation.


```apex
functions.FunctionInvocationError testError = new MyFunctionInvocationError();
System.debug('Error: ' + testError.getMessage() + ' Type: ' + testError.getType());

```

