---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41946de466c338ac2e1be2b0bb6f3d15f344fc4027f825bcfa91d6afb784b051
title: Exception Statements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/debugging/apex-exception-statements.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-exception-statements.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 625b28d5ea1e39a1d47d2b69fc3fbac3a14858b97aa8e5bdf96b644f69f12b4c
products:
  - Salesforce Platform
---

# Exception Statements

Apex uses _exceptions_ to note errors and other events that disrupt the normal flow of code execution. `throw` statements can be used to generate exceptions, while `try`, `catch`, and `finally` can be used to gracefully recover from an exception.

## Throw Statements

A `throw` statement allows you to signal that an error has occurred. To throw an exception, use the `throw` statement and provide it with an exception object to provide information about the specific error. In this example, _exceptionObject_ is a placeholder value:



```apex
throw exceptionObject;
```

## Try-Catch-Finally Statements

The `try`, `catch`, and `finally` statements can be used to gracefully recover from a thrown exception:

- The `try` statement identifies a block of code in which an exception can occur.
- The `catch` statement identifies a block of code that can handle a particular type of exception. A single `try` statement can have zero or more associated `catch` statements. Each `catch` statement must have a unique exception type. Also, once a particular exception type is caught in one `catch` block, the remaining `catch` blocks, if any, aren’t executed.
- The `finally` statement identifies a block of code that is guaranteed to execute and allows you to clean up your code. A single `try` statement can have up to one associated `finally` statement. Code in the `finally` block always executes regardless of whether an exception was thrown or the type of exception that was thrown. Because the `finally` block always executes, use it for cleanup code, such as for freeing up resources.

## Syntax

The syntax of the `try`, `catch`, and `finally` statements is as follows. In this syntax, _code_block_ and _exceptionType variableName_ are placeholder values.



```apex
try {
  // Try block
 code_block
} catch (exceptionType variableName) {
  // Initial catch block.
  // At least the catch block or the finally block must be present.
 code_block
} catch (Exception e) {
  // Optional additional catch statement for other exception types.
  // Note that the general exception type, 'Exception',
  // must be the last catch block when it is used.
 code_block
} finally {
  // Finally block.
  // At least the catch block or the finally block must be present.
 code_block
}
```

At least a `catch` block or a `finally` block must be present with a `try` block. The following is the syntax of a try-catch block, where _code_block_ and _exceptionType variableName_ are placeholder values.



```apex
try {
 code_block
} catch (exceptionType variableName) {
 code_block
}
// Optional additional catch blocks

```

The following is the syntax of a try-finally block, where _code_block_ is a placeholder value.



```apex
try {
 code_block
} finally {
 code_block
}
```

This is a skeletal example of a try-catch-finally block.



```apex
try {
    // Perform some operation that
    //   might cause an exception.
} catch(Exception e) {
    // Generic exception handling code here.
} finally {
    // Perform some clean up.
}
```

## Exceptions that Can’t be Caught

Some special types of built-in exceptions can’t be caught. Those exceptions are associated with critical situations in the Lightning Platform. These situations require the abortion of code execution and don’t allow for execution to resume through exception handling. One such exception is the limit exception (`System.LimitException`) that the runtime throws if a governor limit such as heap size or CPU time has been exceeded, when the maximum number of SOQL queries issued has been exceeded, an attempt is made to retrieve more than the maximum number of records, and so on. Other examples are exceptions thrown when assertion statements fail (through `System.assert` methods) or license exceptions.

When exceptions are uncatchable, `catch` blocks, as well as `finally` blocks if any, aren’t executed.

## Versioned Behavior Changes

In API version 41.0 and later, unreachable statements in your code will cause compilation errors. For example, the following code block generates a compile time error in API version 41.0 and later. The third statement can never be reached because the previous statement throws an unconditional exception.



```apex
Boolean x = true;
throw new NullPointerException();
x = false;
```
