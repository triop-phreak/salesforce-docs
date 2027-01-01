---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 2bb8079f2c476cd299f740c50853730ab6b255ee3f837f1f5046f74a075c2aa8
title: FunctionInvocation Interface
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_interface_functions_FunctionInvocation.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_functions_FunctionInvocation.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6aea1be2604eb0a4dd788387bdfdbb522100cbba04c95563685336eece968965
description: Use FunctionInvocation to get the status and results of a synchronous or asynchronous Function invocation.Returns error information for a Function invocation.Returns the invocation ID of the Function invocation.Returns the response string of the Function invocation.Returns the status of the Function invocation.
---
# FunctionInvocation Interface

Use FunctionInvocation to get the status and results of a synchronous or asynchronous Function invocation.

## Namespace

[functions](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_functions.htm "The Functions namespace provides classes and methods used to invoke and manage Salesforce Functions.")

## Usage

The results of a Function invocation are passed back via FunctionInvocation. Use this instance to determine if the invocation was successful, and any results from the Function invocation.

You can also implement your own FunctionInvocation interface if you run Apex tests with your Function invocation code. Your test code can create and use your own FunctionInvocation instance in place of using the results from a call to Function.invoke().

- **[FunctionInvocation Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_functions_FunctionInvocation.htm#apex_functions_FunctionInvocation_methods)**
- **[FunctionInvocation Example Implementation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_functions_FunctionInvocation.htm#apex_interface_functions_FunctionInvocation_Example)**

## FunctionInvocation Methods

The following are methods for FunctionInvocation.

- **[getError()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_functions_FunctionInvocation.htm#apex_functions_FunctionInvocation_getError)**  
    Returns error information for a Function invocation.
- **[getInvocationId()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_functions_FunctionInvocation.htm#apex_functions_FunctionInvocation_getInvocationId)**  
    Returns the invocation ID of the Function invocation.
- **[getResponse()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_functions_FunctionInvocation.htm#apex_functions_FunctionInvocation_getResponse)**  
    Returns the response string of the Function invocation.
- **[getStatus()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_functions_FunctionInvocation.htm#apex_functions_FunctionInvocation_getStatus)**  
    Returns the status of the Function invocation.

### getError()

Returns error information for a Function invocation.

#### Signature

public functions.FunctionInvocationError getError()

#### Return Value

Type: [functions.FunctionInvocationError](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_functions_FunctionInvocationError.htm#apex_interface_functions_FunctionInvocationError "Use FunctionInvocationError to get detailed error information about a failed Function invocation.")

Contains a FunctionInvocationError instance that you can use to get information about any invocation errors. If the Function was invoked successfully, the returned instance is null.

### getInvocationId()

Returns the invocation ID of the Function invocation.

#### Signature

public String getInvocationId()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

This ID is available after a call to either the synchronous or asynchronous Function.invoke() methods. For asynchronous invocations, this ID can be used to check the status of the queued invocation.

### getResponse()

Returns the response string of the Function invocation.

#### Signature

public String getResponse()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

The response string is the raw request JSON response, which can be parsed using the [JSONParser Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_JsonParser.htm#apex_class_System_JsonParser "Represents a parser for JSON-encoded content.").

### getStatus()

Returns the status of the Function invocation.

#### Signature

public functions.FunctionInvocationStatus getStatus()

#### Return Value

Type: [functions.FunctionInvocationStatus](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_functions_FunctionInvocationStatus.htm "Represents the status of a Function invocation.")

The result of the invocation, such as FunctionInvocationStatus.SUCCESS or FunctionInvocationStatus.ERROR.

## FunctionInvocation Example Implementation

This is an example implementation of the functions.FunctionInvocation interface.

public with sharing class MyFunctionInvocationError
  implements functions.FunctionInvocationError {
    public String getMessage() {
      return 'Mock error message for testing';
    }
    public functions.FunctionErrorType getType() {
      return functions.FunctionErrorType.FUNCTION\_EXCEPTION;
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

The following example tests the implementation:

functions.FunctionInvocation testInvocation = new MyFunctionInvocation();
if (testInvocation.getStatus() == functions.FunctionInvocationStatus.ERROR) {
    System.debug('Error: ' + (testInvocation.getError() != null ? testInvocation.getError().getMessage() : 'UNKNOWN'));
    return;
}