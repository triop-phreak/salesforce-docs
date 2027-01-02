---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fd539839e2c22191282156d011f8e49e26e6810d6fa121b00c5983aa63cb81d2
title: Configuration Overrides
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-sdk/latest/config-override.md
canonical_url: https://docs.mulesoft.com/mule-sdk/latest/config-override
source_site: docs.mulesoft.com
content_type: documentation
content_hash: caa8bf851afccac5f8f816f22b5f5ca8e7c201ecdb9269f001b295bdfc4fa0e6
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
keywords: mule, sdk, config, configuration, override, parameter
---

# Configuration Overrides

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

A parameter in your configuration that serves as a _global default_ specifies a default value or
behavior for other operations and sources to use. For components in an app to override the value of
that parameter, you can use `@ConfigOverride`.

## What is a Configuration Override?

This feature binds a parameter from a source or operation to a parameter in a configuration. When a
parameter is annotated with `@ConfigOverride`, but a value is not specified for it through the DSL,
the configuration value for the parameter with _exactly_ the same name will be injected on it.

The `@ConfigOverride` annotation can be applied to an argument of an operation method or to a field
of a source. However, it cannot be used on configurations or connections.

For example, assume that a parameter is declared in your configuration like this:

```java
@Parameter
@Optional(defaultValue = "10")
int maxRetries;
```

Also assume that the above configuration is used in an operation:

```java
public void request(@Config ConfigType config, @ConfigOverride int maxRetries)
  // ...
}
```

The `maxRetries` parameter in the `request` operation above can receive its value in a few ways:

- The default value specified in the `maxRetries` parameter configuration is used when the operation
  and configuration (shown in the XML below) _do not_ provide a value for `maxRetries`.

  ```xml
  <extension:config name="sampleConfig">

  <flow name="requestFlow">
    <extension:request config-ref="sampleConfig">
  </flow>
  ```

  In the operation, the `maxRetries` parameter will take the default value of `10`.

- The value provided for `maxRetries` in the configuration (shown below) is used when the value for
  the parameter is not specified in the operation but is explicit in the configuration.

  ```xml
  <extension:config name="sampleConfig" maxRetries=2>

  <flow name="requestFlow">
     <extension:request config-ref="sampleConfig">
  </flow>
  ```

  In the operation, `maxRetries` will take the value `2`.

- The value provided for the `maxRetries` parameter in the operation is used when this parameter is
  explicitly added to the DSL.

  ```xml
  <extension:config name="sampleConfig" maxRetries=2>

  <flow name="requestFlow">
     <extension:request config-ref="sampleConfig" maxRetries=5>
  </flow>
  ```

  In the operation, the `maxRetries` parameter takes the value `5`.

Note that this feature does not change the values set in the configuration. It only injects the
configuration values into the parameters or retains the specified values.

## Configuration Override Requirements

There are a couple of requirements for overriding configuration parameters:

- The name and type of the parameter in the configuration must be the same as the one that is
  annotated with `@ConfigOverride`.

- If an operation has a parameter that is annotated with `@ConfigOverride`, it must also have the
  corresponding configuration as parameter.

- If a source has a field that is annotated with `@ConfigOverride`, it must also have the
  corresponding configuration as a field.

## Configuration Override Parameter within Parameter Groups

This annotation can also be used to reference a `Parameter` that belongs to a `ParameterGroup`
within a configuration, for example:

```java
public class ConfigType{

  @ParameterGroup(name = "Strategy")
  private RetryStrategy retryStrategy;

  // ... Parameter getters
}
```

```java
public class RetryStrategy{

  @Parameter
  private int maxRetries;

  @Parameter
  private String retriesExhaustedMessage;

  // ... Parameter getters
}
```

This operation uses the `@ConfigOverride` that references `maxRetries` inside the `RetryStrategy`
class:

```java
public void request(@Config ConfigType config, @ConfigOverride int maxRetries)
  // ...
}
```

## Configuration Override with POJOs

Your configuration can override any parameters that are POJOs. The content of the POJO parameter in
the operation or source will be totally defined by the configuration or totally defined by the
operation. This means that you cannot define a partially populated POJO and expect the rest of the
POJO to have the configuration values injected.

The logic to decide which values to use is the same as if it were a simple Java type.

## Configuration Parameter without a Default Value

An optional configuration parameter does not have a default value, so its value will default to null
for any operation or source parameter that references it with `@ConfigOverride`.

The parameter in this example is declared in the configuration:

```java
@Parameter
@Optional
private String retriesExhaustedMessage;
```

In the next example, an operation has configuration and configuration override parameters:

```java
public void request(@Config ConfigType config, @ConfigOverride String retriesExhaustedMessage)
  // ...
}
```

If `retriesExhaustedMessage` is not specified in the configuration and the operation, its value will
be null.

## Configuration Override Example

This section provides is a simplified example that uses `@ConfigOverride`.

Here is the definition of the Configuration:

```java
@Configuration(name = "config")
@Operations({AmqpConsume.class, AmqpPublish.class, AmqpPublishConsume.class, })
public class AmqpConfig {

  @Parameter
  @Expression(NOT_SUPPORTED)
  @Optional(defaultValue = "*/*")
  private String contentType;


  @Expression(NOT_SUPPORTED)
  @ParameterGroup(name = "Consumer Config", showInDsl = true)
  private AmqpConsumerConfig consumerConfig;


  // ... All parameter getters

}
```

The `AmqpConsumerConfig` class has parameters that will be referenced by the `@ConfigOverride`
annotation in this example:

```java
public final class AmqpConsumerConfig {

  @Parameter
  @Optional(defaultValue = "IMMEDIATE")
  @Expression(NOT_SUPPORTED)
  private AckMode ackMode;

  @Parameter
  @Optional(defaultValue = "false")
  @Expression(NOT_SUPPORTED)
  private boolean noLocal;

  @Parameter
  @Optional(defaultValue = "false")
  @Expression(NOT_SUPPORTED)
  private boolean exclusiveConsumers;

  @Parameter
  @Optional(defaultValue = "4")
  @Expression(NOT_SUPPORTED)
  private int numberOfConsumers;

  // ... All parameter getters
}
```

This source has an `AmqpConfig` and parameters with the `ConfigOverride` annotation:

```java
@Alias("listener")
@EmitsResponse
@MetadataScope(outputResolver = AmqpOutputResolver.class)
public class AmqpListener extends Source<Object, AmqpMessageAttributes> {


  @Connection
  private ConnectionProvider<AmqpTransactionalConnection> connectionProvider;

  private AmqpTransactionalConnection connection;

  @Config
  private AmqpConfig config; (1)

  @Parameter
  private String queueName;

  @Parameter
  @ConfigOverride
  private AckMode ackMode; (2)

  @Parameter
  @ConfigOverride
  private int numberOfConsumers; (2)

  @Parameter
  @Optional
  private String consumerTag;


  @Override
  public void onStart(SourceCallback<Object, AmqpMessageAttributes> sourceCallback) throws MuleException {
    // ...
  }
  // ...
  @Override
  public void onStop() {
    // ...
  }
  // ...
}
```

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>Configuration that specifies the values that override the <code>@ConfigOverride</code> annotated parameters.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>Parameter that if not specified in the operation will inherit the configuration value of the parameter with <em>exactly</em> the same name. Note that the parameters with these names belong to a <code>ParameterGroup</code>.</td></tr></tbody></table>

This example shows how the override behaves:

```xml
<amqp:config name="config">
 <amqp:connection host="localhost" port="5671" virtualHost="/" username="guest" password="guest"/>
 <amqp:consumer-config numberOfConsumers="16" /> (1)
</amqp:config>

<flow name="amqpStatisticsListen">
  <amqp:listener config-ref="config" queueName="statisticsQueue" numberOfConsumers="1"/> (2)
  <!-- process statistics -->
  <logger level="INFO" message="#[payload]"/>
</flow>
```

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>In the configuration, <code>numberOfConsumers</code> is explicitly set to <code>16</code>, but <code>ackMode</code> takes the default value.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>In the source, <code>numberOfConsumers</code> is specified, so it will take the value <code>1</code>. <code>ackMode</code> is not specified, so it will take the value from the config, which is <code>IMMEDIATE</code>.</td></tr></tbody></table>
