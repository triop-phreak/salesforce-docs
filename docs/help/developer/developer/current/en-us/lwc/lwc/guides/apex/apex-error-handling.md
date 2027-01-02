---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a34eb9f1cef8416f5ae55cfde5df5d10854496212393a1147276e67c819baaf8
title: Handle Errors from Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/apex/apex-error-handling.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/apex-error-handling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76a98d628090cf22396031a41df37ad88ba1c731d750b5d646fcda33b19521d1
products:
  - Salesforce Platform
---
# Handle Errors from Apex

Apex throws different exceptions like `DmlException` or `QueryException`. You can use these [Apex built-in exceptions](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_exception_methods.htm) or create a custom exception. You can also create and throw an `AuraHandledException` to handle the exception more gracefully in your JavaScript code. `AuraHandledException` is supported in LWC and Aura components.

When your Apex controller code encounters an error, you can use a try-catch block and handle the error in Apex. Otherwise, the error becomes unhandled and gets thrown directly to the client.


## Return the Default Unhandled Exception

Handling Apex errors allow you to control the error details that are returned to the client. Consider this Apex method that uses a variable that returns null and throws an unhandled exception. Since we're not passing in the `str` parameter, `str` is null and `str.toUpperCase()` throws an exception.

```apex
//ErrorExamples.cls
public with sharing class ErrorExamples {

  @AuraEnabled(cacheable=true)
  public static String unhandled(String str) {
    return str.toUpperCase();
  }
}
```

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has many examples that demonstrate error handling when retrieving data from Apex. Look for components that start with `apex*`, such as [`apexImperativeMethod`](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/apexImperativeMethod).

The error is returned directly from Apex and surfaces the `ErrorExamples` class name in the `body.stackTrace` property.

```json
{
  "status": 500,
  "body": {
    "exceptionType": "System.NullPointerException",
    "isUserDefinedException": false,
    "message": "Attempt to de-reference a null object",
    "stackTrace": "Class.ErrorExamples.unhandled: line 9, column 1"
  },
  "headers": {},
  "ok": false,
  "statusText": "Server Error",
  "errorType": "fetchResponse"
}
```

## Create a Custom Exception

You can throw and catch a custom exception using `AuraHandledException` or by defining a custom exception class that extends `Exception`.

### Throw a Custom `AuraHandledException` Error

The `AuraHandledException` returns a custom error message to a JavaScript controller on an Aura component. However, it's also supported on Lightning web components.

```apex
//ErrorExamples.cls
public with sharing class ErrorExamples {

  @AuraEnabled(cacheable=true)
  public static String auraException(String str) {
    try {
      return str.toUpperCase();
    } catch(Exception e) {
      throw new AuraHandledException('Something went wrong: ' + e.getMessage());
    }
  }
}
```

The error message includes your custom message and the one returned from Apex, which is available via `e.getMessage()`. But the error doesn't include the `body.stackTrace` property.

```json
{
  "status": 500,
  "body": { "message": "Something went wrong: Attempt to de-reference a null object" },
  "headers": {},
  "ok": false,
  "statusText": "Server Error",
  "errorType": "fetchResponse"
}
```

### Throw a Custom `MyException` Error

You can throw your own exception and pass in your own message, for example, using `MyException`. See [Create Custom Exceptions](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_exception_custom.htm).

```apex
//ErrorExamples.cls
public with sharing class ErrorExamples {

  @AuraEnabled(cacheable=true)
  public static String custom(String str) {
    try {
      return str.toUpperCase();
    } catch(Exception e) {
      throw new MyException('Something went wrong: ' + e);
    }
  }

  public class MyException extends Exception {}
}
```

The error message includes the line number and Apex class name that triggered the exception.

```json
{
  "status": 500,
  "body": {
    "exceptionType": "ErrorExamples.MyException",
    "isUserDefinedException": true,
    "message": "Something went wrong: ",
    "stackTrace": "Class.ErrorExamples.custom: line 26, column 1\nCaused by\nClass.ErrorExamples.custom: line 24, column 1"
  },
  "headers": {},
  "ok": false,
  "statusText": "Server Error",
  "errorType": "fetchResponse"
}
```

## Suppress Exceptions for Null Values

In some cases, you can choose to handle errors on the server and not return an exception to the client at all. For example, if you encounter an exception from a third-party call, you can handle the exception in Apex and not forward the error to the client.

This example uses the [safe navigation operator](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_SafeNavigationOperator.htm) to return the upper case of a given string only when the `str` variable is not null, or return null otherwise.

```apex
@AuraEnabled(cacheable=true)
public static String noException(String str) {
  return str?.toUpperCase();
}
```

## Return a Custom Error Object

All the previous examples return an error using a string. To return a custom error object instead, create a wrapper class that defines the variables you want to include.

The error includes the variables you defined in the wrapper class.

```json
{
  "status": 500,
  "body": {
    "exceptionType": "AccountController.MyException",
    "isUserDefinedException": true,
    "message": "{\"severity\":\"LOW\",\"errorMessage\":\"Attempt to de-reference a null object\"}",
    "stackTrace": "Class.AccountController.customErrorWrapper: line 38, column 1"
  },
  "headers": {},
  "ok": false,
  "statusText": "Server Error",
  "errorType": "fetchResponse"
}
```

Using a wrapper class to define your error structure can be helpful when you work with a team that needs to standardize their Apex errors.

## Apex Error Handling Considerations

When handling Apex errors, make sure the `catch` block considers different Apex exceptions. For example, handle `DmlException` and `QueryException` errors if you're working with DML and SOQL statements.

```apex
try {
   ...
} catch(QueryException e){
   ...
} catch(DMLException e){
   ...
} catch(Exception e){
   ...
}
```

Consider these additional guidelines.

- Split your code into different modules if you expect to handle multiple use cases. Don't place all code inside the `try` block.
- If errors from different blocks must be handled in different ways, use multiple try-catch blocks.
- Handle only the errors you expect to see in the `catch` block. The rest should be propagated further.

**See Also**

- [_Apex Developer Guide_: Exception Statements](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_exception_statements.htm)
- [_Apex Reference Guide_: Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_exception_methods.htm)
- [_Lightning Aura Components Developer Guide_: Returning Errors from an Apex Server-Side Controller](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/controllers_server_apex_custom_errors.htm)
