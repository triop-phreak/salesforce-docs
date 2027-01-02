---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 752f89245747876727c784ffa9d056d435530e87d053027463c0a4071b66bd0b
title: Functions Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-functions/apex-namespace-functions.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-functions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44c1822c19ad12a999c757016305981165bc4647d2fa1522e90bf951cfef064f
products:
  - Salesforce Platform
---

# Functions Namespace

The Functions namespace provides classes and methods used to invoke and manage Salesforce Functions.

Salesforce Functions is your code, run on demand, in the Salesforce Functions trusted elastic compute cloud. Upload your complex business logic code, written using your preferred languages and frameworks, and Salesforce Functions takes care of everything else necessary to invoke your code in a secure, multi-tenant aware, and self-scaling environment. For more details on Salesforce Functions, see [Salesforce Functions](https://developer.salesforce.com/docs/platform/functions/guide).

The following are the classes in the `functions` namespace.

-   **[Function Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/function/apex-class-functions-function.md#function-class)**  


    Use the Function class to access deployed Salesforce Functions, and invoke them synchronously or asynchronously.

-   **[FunctionCallback Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/functioncallback/apex-interface-functions-functioncallback.md#functioncallback-interface)**  


    Represents the callback Salesforce calls when an asynchronous, queued Function invocation has completed.

-   **[FunctionErrorType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/functionerrortype/apex-enum-functions-functionerrortype.md)**  


    Represents the error type of FunctionInvocationError.

-   **[FunctionInvocation Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/functioninvocation/apex-interface-functions-functioninvocation.md#functioninvocation-interface)**  


    Use FunctionInvocation to get the status and results of a synchronous or asynchronous Function invocation.

-   **[FunctionInvocationError Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/functioninvocationerror/apex-interface-functions-functioninvocationerror.md#functioninvocationerror-interface)**  


    Use FunctionInvocationError to get detailed error information about a failed Function invocation.

-   **[FunctionInvocationStatus Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/functioninvocationstatus/apex-enum-functions-functioninvocationstatus.md)**  


    Represents the status of a Function invocation.

-   **[FunctionInvokeMock Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/functioninvokemock/apex-interface-functions-functioninvokemock.md#functioninvokemock-interface)**  


    Use the `FunctionInvokeMock` interface to mock Salesforce Functions responses during testing.

-   **[MockFunctionInvocationFactory Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/mockfunctioninvocationfactory/apex-class-functions-mockfunctioninvocationfactory.md#mockfunctioninvocationfactory-class)**  


    Use the `MockFunctionInvocationFactory` methods to generate appropriate mock responses for testing Salesforce Functions.


