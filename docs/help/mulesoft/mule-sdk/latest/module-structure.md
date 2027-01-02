---
product: Mule SDK
version: 1.13
is-latest-version: true
keywords: mule, sdk, module, extension, components, structure
---

# Learning the Module Model

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The entry point for building a Mule module is the `@Extension` annotated class. This class is used
to export all the module functionality and all the elements associated with it.

> [!WARNING] This class **must** be a public, non-abstract class. The `@Extension` annotation cannot
> be used on interfaces, abstract classes, private/protected classes, or typed classes (with
> generics).

```java
@Extension(name = "basic")
public class BasicModule {
}
```

When using the `@Extension` annotation, you need to provide a descriptive and concise name for your
module. You should not use `extension`, `module`, or `connector` in the module name. If you do, the
SDK will trim them. Optionally, you can specify the attribute `vendor` and the attribute `category`
(See [Licensing](license)).

Once you have created an empty module, you can start adding elements to it.

![Model of a basic module](_images/model.png)

Figure 1. Basic Module Structure

At a high level, the elements are:

- [Components](#components-2)

  - [Operations](operations)

  - [Sources](sources)

  - [Functions](functions)

  - [Routers](routers)

  - [Scopes](scopes)

- [Connection Providers](connections)

- [Configurations](configs)

- [Parameters](parameters)

## Components

Components are the key to the functionality of a module. Given a set of parameters, they can be
executed to produce or alter messages in a flow.

Sources and Operations are the most common components in a module:

- [Operations](operations) are components that process an incoming message and generate a result.

- [Sources](sources) are components that receive or generate new messages to be processed by the
  Mule Runtime.

## Configuration

Configurations are a set of configurable parameters that affect the behavior of the Module.
[Sources](sources) and [Operations](operations) typically depend on a Configuration for parameters
that determine their behavior. However, some can work on their own without a Configuration.

There is no requirement to declare a Configuration for a Module, but you can declare as many as you
need. Different configurations might provide a different set of parameters and specify a set of
[Operations](operations) and [Sources](sources) that are only available when using that
configuration.

## Connection Providers

A [Connection Provider](connections) is the Module element in charge of handling connections, which
are created from a [Configuration](configs). They centralize the logic and parameterization to
provision and release connections of some specific type.

Like the [Configurations](configs), [Sources](sources), and [Operations](operations), Connection
Providers typically depend on a connection in order to be executed. A connection is not required but
is common. Connections used by [Operations](operations) and [Sources](sources) are provided by the
[Connection Provider](connections).

[Connection Providers](connections) are bound to [Configurations](configs).
[Configurations](configs) can have none, one, or many [Connection Providers](connections) that
create different types of connections, for example, one `ConnectionProvider` for HTTPS and another
for (non-secured) HTTP connections.

## Parameters

`Parameters` are the most granular elements on the module model, and they are used in all these
elements: [Operations](operations), [Sources](sources), [Configurations](configs), and
[Connection Providers](connections).

They represent configurable elements that accept the values for elements to execute, or they hold
the configured values.

## Other Elements

A module can have other element types, for example, [Routers](routers), [Scopes](scopes),
[Functions](functions), or [Errors](errors). The ones described here are the core elements that most
modules are likely going to have.
