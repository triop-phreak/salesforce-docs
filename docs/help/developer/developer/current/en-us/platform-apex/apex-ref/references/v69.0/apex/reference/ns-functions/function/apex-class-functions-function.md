---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63858d21647dda24edaefb9ee3f0b442277477544bb70d2e218248bf66ef8b5a
title: Function Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-functions/function/apex-class-functions-function.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-functions-function.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0df03fe529bc7ffb9a9a1d1fde9a42444f6a6805300e98c9070109d090435078
products:
  - Salesforce Platform
---

# Function Class

Use the Function class to access deployed Salesforce Functions, and invoke them synchronously or asynchronously.

## Namespace

[functions](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-functions.md)

## Usage

The Function class represents an instance of a deployed Function you can invoke from your org. You can invoke Functions synchronously, or asynchronously using asynchronous Apex.

If your Function takes longer than 2 minutes to return, the request times out. To avoid timing out, consider using asynchronous invocation. Invoking a Function asynchronously doesn’t count against asynchronous Apex limits, such as Apex Queueable limits.

Before synchronously invoking a Function, commit any pending data operations in Apex, otherwise you get a CalloutException. For asynchronous invocations, the queued invocation doesn’t happen if the Apex transaction isn’t committed. Any data operations that happen in the Function itself aren’t considered part of the Apex transaction.

Functions can’t be invoked in an Apex test. A “Function invocations from Apex tests are not supported” CalloutException is thrown if Apex determines that a Function is being invoked during a test. If you must run tests against code that invokes Functions, mock your Function invocations during the tests. See [FunctionInvocation Example Implementation](https://developer.salesforce.com/docs/platform/apex-ref/references/functioninvocation/apex-interface-functions-functioninvocation.md#functioninvocation-example-implementation) for an example of a mocked FunctionInvocation that you can use in testing.

## Example

The following example synchronously invokes a deployed “accountfunction” Function:


```apex
functions.Function accountFunction = functions.Function.get('MyProject.accountfunction');
functions.FunctionInvocation invocation = accountFunction.invoke('{ "accountName" : "Acct", "contactName" : "MyContact", "opportunityName" : "Oppty" }');
String jsonResponse = invocation.getResponse();
```

The following example asynchronously invokes a deployed “AccountFunction” Function, using the provided callback:


```apex
functions.Function accountFunction = functions.Function.get('MyProject.accountfunction');
accountFunction.invoke('{ "accountName" : "Acct", "contactName" : "MyContact", "opportunityName" : "Oppty" }', new MyCallback());

public with sharing class MyCallback
  implements functions.FunctionCallback {
    public void handleResponse(functions.FunctionInvocation result) {
      // Handle result of function invocation
      // ...
    }
}
```

-   **[Function Methods](#function-methods)**  


## Function Methods

The following are methods for `Function`.

-   **[get(functionName)](#getfunctionname)**  


    Returns the Function instance for the named Function and Project. The Function must be properly deployed and have appropriate permissions to work with the org running your Apex code.

-   **[get(namespace, functionName)](#getnamespace-functionname)**  


    Returns the Function instance for the named Function, Project, and Namespace. The Function must be properly deployed and have appropriate permissions to work with the org running your Apex code.

-   **[invoke(payload, callback)](#invokepayload-callback)**  


    Invokes the Function asynchronously.

-   **[invoke(payload)](#invokepayload)**  


    Invokes the Function synchronously.


### get(functionName)

Returns the Function instance for the named Function and Project. The Function must be properly deployed and have appropriate permissions to work with the org running your Apex code.

#### Signature

`public static functions.Function get(String functionName)`



#### Parameters

-   **_functionName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The name of the Salesforce Function and the Functions Project that the Function is part of. The format of the parameter string is “_project name_._function name_”. For example, to retrieve the `generatepdf` Function in the `Onboarding` Function Project, use `Onboarding.generatepdf`. The Function and Project must be deployed to a compute environment connected to the org.

#### Return Value

Type: [functions.Function](#function-class)

Returns a Function instance that you can invoke.

#### Usage

The `Function.get()` method can throw the following exceptions:

-   `InvalidParameterValueException` — The _functionName_ parameter doesn’t have the correct _project name_._function name_ format.
-   `NoDataFoundException` — The project or Function name provided in the _functionName_ parameter couldn’t be found. Make sure the project and Function name are spelled correctly and that the project and Function have been properly deployed.

### get(namespace, functionName)

Returns the Function instance for the named Function, Project, and Namespace. The Function must be properly deployed and have appropriate permissions to work with the org running your Apex code.

#### Signature

`public static functions.Function get(String namespace, String functionName)`



#### Parameters

-   **_namespace_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The name of the Namespace that both the Salesforce Function and the Functions Project are part of. The org the Function is in must be `global` to access across namespaces. Default value is the same org where the method is being called.
-   **_functionName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The name of the Salesforce Function and the Functions Project that the Function is part of. The format of the parameter string is “_project name_._function name_”. For example, to retrieve the `generatepdf` Function in the `Onboarding` Function Project, use `Onboarding.generatepdf`. The Function and Project must be deployed to a compute environment connected to the org.

#### Return Value

Type: [functions.Function](#function-class)

Returns a Function instance that you can invoke.

#### Usage

The `Function.get()` method can throw the following exceptions:

-   `InvalidParameterValueException` — The _functionName_ parameter doesn’t have the correct _project name_._function name_ format.
-   `NoDataFoundException` — The project or Function name provided in the _functionName_ parameter couldn’t be found. Make sure the project and Function name are spelled correctly and that the project and Function have been properly deployed.
-   `RuntimeException` — The function is `public` yet references a function across namespaces. Make sure to retrieve references across namespaces only in a `global` org.

### invoke(payload, callback)

Invokes the Function asynchronously.

#### Signature

`public functions.FunctionInvocation invoke(String payload, functions.FunctionCallback callback)`



#### Parameters

-   **_payload_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The payload data that gets passed to the Function. Specify your payload data in a JSON-format string.
-   **_callback_**: Type: [functions.FunctionCallback](https://developer.salesforce.com/docs/platform/apex-ref/references/functioncallback/apex-interface-functions-functioncallback.md#functioncallback-interface) A FunctionCallback implementation that gets called when your Function is invoked asynchronously.

#### Return Value

Type: [functions.FunctionInvocation](https://developer.salesforce.com/docs/platform/apex-ref/references/functioninvocation/apex-interface-functions-functioninvocation.md#functioninvocation-interface)

Returns a FunctionInvocation that contains information about the results of the invocation, such as the Function response, or error results.

#### Usage

The `Function.invoke(payload, callback)` method can throw the following exceptions:

-   `CalloutException` — One of the following conditions causes this exception to be thrown:

    -   Salesforce Functions isn’t enabled on the current org. For more details on enabling Functions, see [Configure Orgs for Functions](https://developer.salesforce.com/docs/platform/functions/guide/config-org#enable-functions-on-dev-hub-orgs) in the Functions Developer Guide.
    -   The Function is being invoked in an Apex test. Functions can’t be invoked in tests.
    -   The “Functions” permission set is missing or has incorrect permissions for `FunctionInvocationRequest`. For more details on the correct permissions for `FunctionInvocationRequest` see [Function Permissions](https://developer.salesforce.com/docs/platform/functions/guide/permissions) in the Functions Developer Guide.
    -   The provided payload isn’t valid JSON.
    -   The Function hasn’t completed deployment to a compute environment or invocation request returns a 404 HTTP error.
-   `InvalidParameterValueException` — The _callback_ parameter is null or references a class that doesn’t implement `functions.FunctionCallback`.
-   `NoDataFoundException` — A reference for the Function couldn’t be found in the current org. Make sure the project and Function have been properly deployed.

### invoke(payload)

Invokes the Function synchronously.

#### Signature

`public functions.FunctionInvocation invoke(String payload)`



#### Parameters

-   **_payload_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The payload data that gets passed to the Function. Specify your payload data in a JSON-format string.

#### Return Value

Type: [functions.FunctionInvocation](https://developer.salesforce.com/docs/platform/apex-ref/references/functioninvocation/apex-interface-functions-functioninvocation.md#functioninvocation-interface)

Returns a FunctionInvocation that contains information about the results of the invocation, such as the Function response, or error results.

#### Usage

The `Function.invoke(payload)` method can throw the following exceptions:

-   `CalloutException` — One of the following conditions causes this exception to be thrown:

    -   Salesforce Functions isn’t enabled on the current org. For more details on enabling Functions, see [Configure Orgs for Functions](https://developer.salesforce.com/docs/platform/functions/guide/config-org#enable-functions-on-dev-hub-orgs) in the Functions Developer Guide.
    -   The Function is being invoked in an Apex test. Functions can’t be invoked in tests.
    -   The provided payload isn’t valid JSON.
    -   There are pending DML operations.
    -   The Function is being synchronously invoked from an Apex trigger.
    -   The Function hasn’t completed deployment to a compute environment or invocation request returns a 404 HTTP error.
    -   The Function request returns a 5xx HTTP error.
    -   The Function invocation has exceeded the time limit for synchronous invocations. For details on the time limit and work-arounds, see [Limits](https://developer.salesforce.com/docs/platform/functions/guide/limits#apex-limits-and-functions) in the Functions Developer Guide.
-   `NoDataFoundException` — A reference for the Function couldn’t be found in the current org. Make sure the project and Function have been properly deployed.

