---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fae10baaad1d4c55e80fbaa7bbcc2acca9aa5a1e00329748eead62d8cbf58e21
title: MockFunctionInvocationFactory Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-functions/mockfunctioninvocationfactory/apex-class-functions-mockfunctioninvocationfactory.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-functions-mockfunctioninvocationfactory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecdc9f949f92b05ee0307e4d322155b1c69748fb7da6632355664173c0e1acc1
products:
  - Salesforce Platform
---

# MockFunctionInvocationFactory Class

Use the `MockFunctionInvocationFactory` methods to generate appropriate mock responses for testing Salesforce Functions.

## Namespace

[functions](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-functions.md)

## Usage

To mock Salesforce Functions testing, implement an appropriate mock response in the `respond(functionName,payload)` method of the `FunctionInvokeMock` interface. During mock testing of a Salesforce Functions, the Apex runtime sends the response specified in the `respond()` method, rather than invoking the function itself. Appropriate success and error messages can be configured with the `createSuccessResponse(invocationId,message)` and `createErrorResponse(invocationId,functionsErrorType,errorMsg)` methods.

See [FunctionInvokeMock Example Implementation](https://developer.salesforce.com/docs/platform/apex-ref/references/functioninvokemock/apex-interface-functions-functioninvokemock.md#functioninvokemock-example-implementation).

-   **[MockFunctionInvocationFactory Methods](#mockfunctioninvocationfactory-methods)**  


## MockFunctionInvocationFactory Methods

The following are methods for `MockFunctionInvocationFactory`.

-   **[createErrorResponse(invocationId, functionsErrorType, errMsg)](#createerrorresponseinvocationid-functionserrortype-errmsg)**  


    Generate a response for an error condition during mock testing of Salesforce Functions.

-   **[createSuccessResponse(invocationId, response)](#createsuccessresponseinvocationid-response)**  


    Generate a response for a successful mock test of Salesforce Functions.


### `createErrorResponse(invocationId, functionsErrorType, errMsg)`

Generate a response for an error condition during mock testing of Salesforce Functions.

#### Signature

`public static functions.FunctionInvocation createErrorResponse(String invocationId, functions.FunctionErrorType functionsErrorType, String errMsg)`



#### Parameters

-   **_invocationId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The ID associated with a call to either the synchronous or asynchronous `Function.invoke()` method.
-   **_functionsErrorType_**: Type: [FunctionErrorType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/functionerrortype/apex-enum-functions-functionerrortype.md) The error type of `FunctionInvocationError`.
-   **_errMsg_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The error message.

#### Return Value

Type: [FunctionInvocation Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/functioninvocation/apex-interface-functions-functioninvocation.md#functioninvocation-interface)

### `createSuccessResponse(invocationId, response)`

Generate a response for a successful mock test of Salesforce Functions.

#### Signature

`public static functions.FunctionInvocation createSuccessResponse(String invocationId, String response)`



#### Parameters

-   **_invocationId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The ID associated with a call to either the synchronous or asynchronous `Function.invoke()` method.
-   **_response_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The message indicating success.

#### Return Value

Type: [FunctionInvocation Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/functioninvocation/apex-interface-functions-functioninvocation.md#functioninvocation-interface)

