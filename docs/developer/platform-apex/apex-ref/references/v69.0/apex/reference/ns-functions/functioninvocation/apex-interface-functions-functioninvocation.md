---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d05874197d53b8dd152cf634c787c430af996acfc3232ac69cf88a0e6541dd7
title: FunctionInvocation Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-functions/functioninvocation/apex-interface-functions-functioninvocation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-functions-functioninvocation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c21bf297ce1a6f3947970eec548b9eae27d0d2e1a37d0816c4fed1e254765ffb
products:
  - Salesforce Platform
---

# FunctionInvocation Interface

Use FunctionInvocation to get the status and results of a synchronous or asynchronous Function invocation.

## Namespace

[functions](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-functions.md)

## Usage

The results of a Function invocation are passed back via FunctionInvocation. Use this instance to determine if the invocation was successful, and any results from the Function invocation.

You can also implement your own FunctionInvocation interface if you run Apex tests with your Function invocation code. Your test code can create and use your own FunctionInvocation instance in place of using the results from a call to `Function.invoke()`.

-   **[FunctionInvocation Methods](#functioninvocation-methods)**  

-   **[FunctionInvocation Example Implementation](#functioninvocation-example-implementation)**  


## FunctionInvocation Methods

The following are methods for `FunctionInvocation`.

-   **[getError()](#geterror)**  


    Returns error information for a Function invocation.

-   **[getInvocationId()](#getinvocationid)**  


    Returns the invocation ID of the Function invocation.

-   **[getResponse()](#getresponse)**  


    Returns the response string of the Function invocation.

-   **[getStatus()](#getstatus)**  


    Returns the status of the Function invocation.


### getError()

Returns error information for a Function invocation.

#### Signature

`public functions.FunctionInvocationError getError()`



#### Return Value

Type: [functions.FunctionInvocationError](https://developer.salesforce.com/docs/platform/apex-ref/references/functioninvocationerror/apex-interface-functions-functioninvocationerror.md#functioninvocationerror-interface)

Contains a `FunctionInvocationError` instance that you can use to get information about any invocation errors. If the Function was invoked successfully, the returned instance is null.

### getInvocationId()

Returns the invocation ID of the Function invocation.

#### Signature

`public String getInvocationId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

This ID is available after a call to either the synchronous or asynchronous `Function.invoke()` methods. For asynchronous invocations, this ID can be used to check the status of the queued invocation.

### getResponse()

Returns the response string of the Function invocation.

#### Signature

`public String getResponse()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

The response string is the raw request JSON response, which can be parsed using the [JSONParser Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/jsonparser/apex-class-system-jsonparser.md#jsonparser-class).

### getStatus()

Returns the status of the Function invocation.

#### Signature

`public functions.FunctionInvocationStatus getStatus()`



#### Return Value

Type: [functions.FunctionInvocationStatus](https://developer.salesforce.com/docs/platform/apex-ref/references/functioninvocationstatus/apex-enum-functions-functioninvocationstatus.md)

The result of the invocation, such as `FunctionInvocationStatus.SUCCESS` or `FunctionInvocationStatus.ERROR`.

## FunctionInvocation Example Implementation

This is an example implementation of the `functions.FunctionInvocation` interface.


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

public with sharing class MyFunctionInvocation
  implements functions.FunctionInvocation {
    public functions.FunctionInvocationStatus getStatus() {
      return functions.FunctionInvocationStatus.ERROR;
    }
    public String getResponse() {
      return 'Mock response for testing';
    }
    public String getInvocationId() {
      return 'MOCKTESTID';
    }
    public functions.FunctionInvocationError getError() {
      functions.FunctionInvocationError testError = new MyFunctionInvocationError();
      return testError;
    }
}
```

The following example tests the implementation:


```apex
functions.FunctionInvocation testInvocation = new MyFunctionInvocation();
if (testInvocation.getStatus() == functions.FunctionInvocationStatus.ERROR) {
    System.debug('Error: ' + (testInvocation.getError() != null ? testInvocation.getError().getMessage() : 'UNKNOWN'));
    return;
}
```

