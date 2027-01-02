---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2cd9d08f956bdf4f8780e75421c9675226e1082a11fa9cf77ba4a26f30d1a44c
title: Errors Definition
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-sdk/latest/errors.md
canonical_url: https://docs.mulesoft.com/mule-sdk/latest/errors
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ecb7094d96dc2ed517d359660237131b523b9ef85b6dd1d57408eed78d8f35d8
description: MuleSoft Documentation Site
products:
  - Mule SDK
release: "1.13"
latest: true
---
---
product: Mule SDK
version: 1.13
is-latest-version: true
keywords: error, sdk, error handling, operations, try, catch, on error, propagate
---

# Errors Definition

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

In Mule, errors are a way of communicating that something went wrong and providing meaningful
information so that a user can take corrective action depending on the kind of error that was
thrown.

See [About Error Handling](https://docs.mulesoft.com/mule-runtime/latest/error-handling) for more detail.

## Defining Module Errors

The first step is to define all the errors that can be thrown by a Module. To do so, you define an
`enum` that implements the `ErrorTypeDefinition` interface. Each value defined in this `enum` is
considered to be an Error.

```java
public enum SimpleError implements ErrorTypeDefinition<SimpleError> {
      INVALID_PARAMETER,
      TIME_OUT,
      NOT_ALLOWED
}
```

### Errors Hierarchy

Module errors can only inherit from errors of the same module (values of the same `enum`) or Mule
errors. Mule errors are defined in `org.mule.runtime.extension.api.error.MuleErrors`.

Note that any error that does not define a parent error automatically inherits from `MULE:ANY`.

```java
public enum HierarchalError implements ErrorTypeDefinition<HierarchalError> {
    INVALID_PARAMETER,
    TIME_OUT,
    NOT_ALLOWED,
    ILLEGAL_ACTION(NOT_ALLOWED),
    BAD_CREDENTIALS(MuleErrors.CONNECTIVITY);

    private ErrorTypeDefinition<? extends Enum<?>> parent;

    HierarchalError(ErrorTypeDefinition<? extends Enum<?>> parent) {
        this.parent = parent;
    }

    HierarchalError() {
    }

    @Override
    public Optional<ErrorTypeDefinition<? extends Enum<?>>> getParent() {
        return Optional.ofNullable(parent);
    }
}
```

### Registering Errors in the Module

The `@Extension` annotated class should be annotated with `@ErrorTypes` to indicate which errors a
Module handles. This annotation references an `ErrorTypeDefinition` `enum` containing the defined
errors.

```java
@Extension(name = "Foo")
@ErrorTypes(HierarchalError.class)
@Xml(prefix = "test-connector")
public class FooExtension {
  // Content
}
```

## Specifying Errors That Can Be Thrown

After declaring all the possible errors in your Module, you need to provide the information that
binds the errors with the Operations that can throw them.

To do that, you need to implement an `ErrorTypeProvider`, which is a class that communicates the
errors that can be thrown by an Operation.

```java
public class ExecuteErrorsProvider implements ErrorTypeProvider {
    @Override
    public Set<ErrorTypeDefinition> getErrorTypes() {
        HashSet<ErrorTypeDefinition> errors = new HashSet<>();
        errors.add(HierarchalErrors.INVALID_PARAMETER);
        errors.add(HierarchalErrors.BAD_CREDENTIALS);
        errors.add(HierarchalErrors.ILLEGAL_ACTION);
        return errors;
    }
}
```

After defining the `ErrorTypeProvider`, you must bind it with the proper Operation. You bind it
using the `@Throws` annotation at the Operation level, for example:

```java
@Throws(ExecuteErrorsProvider.class)
public void execute(){
  // operation body
}
```

In the Studio, an operation that is annotated with `@Throws` annotated Operation will provide a hint
to the user about the errors the operation can throw:

![Workflow on how to select the errors the operation can throw](/mulesoft/current/en-us/mule-sdk/latest/_images/studio-errors.gif)

The XML looks like this:

```xml
<flow name="flowName">
  <try>
    <test-connector:execute/>
    <error-handler >
      <on-error-continue type="TEST-CONNECTOR:ILLEGAL_ACTION">
        <logger level="INFO" message="#[error]"/>
      </on-error-continue>
    </error-handler>
  </try>
</flow>
```

## Throwing Errors

Errors are a Mule representation of a Java Exception that is bound to an specific Error.

There is no static binding between Errors and Exceptions. To communicate an error, the Operation
should throw `org.mule.runtime.extension.api.exception.ModuleException` or child exceptions of this
class, indicating in the Constructor the desired `ErrorTypeDefinition` to throw.

```java
@Throws(ExecuteErrorsProvider.class)
public void execute(){
  try {
      throw new IllegalStateException();
  } catch (IllegalStateException e){
      throw new ModuleException(HierarchalErrors.ILLEGAL_ACTION, e);
  }
}
```

Also, a recommended practice is to wrap this logic inside new exception classes:

```java
public final class IllegalActionException extends ModuleException {

  public IllegalActionException(Exception cause) {
    super(HierarchalErrors.ILLEGAL_ACTION, cause);
  }
}
```

> [!WARNING] Throwing an Error that is not declared in the `ErrorTypeProvider` of an Operation will
> result in an Unexpected Error Exception. Operations are not allowed to throw undeclared Errors.
