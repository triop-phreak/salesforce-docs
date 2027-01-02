---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a63c31753f36639c5c95bda362d9d8cce4bdd553a2bd4fd3b0c6e6ebdf4177ec
title: Creating Configuration Objects
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-sdk/latest/configs.md
canonical_url: https://docs.mulesoft.com/mule-sdk/latest/configs
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cd8d2f2979b60b7cb336eac2879397ac0eae373e11da7bbe713aa6c4911b2be1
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
keywords: mule, sdk, config, configuration
---

# Creating Configuration Objects

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Configurations are a set of configurable parameters that affect the overall behavior of your module.
All modules are required to have at least one configuration, but you can define as many as needed.

Different configurations might not only provide a different set of parameters but also specify their
own set of operations, sources, and connection providers that are only available when using that
configuration.

> [!NOTE] The following examples contain classes mostly from the
> [Mule Extensions API](https://github.com/mulesoft/mule-extensions-api). Some classes, such as the
> `MessageSources.class`, are made up for the following examples.

## Defining Single Configuration Modules

The simplest of cases is that of a Module that has only one configuration. For convenience, you can
use the same class that you previously annotated with `@Extension` for that, for example:

```java
@Extension(name="singleConfig")
@Operations(Operations.class)
@Sources(MessageSources.class)
@ConnectionProviders({BasicAuthConnection.class, OAuthConnection.class})
public class SingleConfigModule {

  @Parameter
  private String someParameter;

  @Parameter
  private Integer numericParameter;

  public String getSomeParameter() {
    return someParameter;
  }

  public String getNumericParameter() {
    return numericParameter;
  }
}
```

The example above shows the full skeleton of a module with a single configuration. You can see how
the same class that declares the extension with all its operations, sources, connections, and so on,
is also enriched with `@Parameter` annotated fields, which will translate into the configuration’s
parameters.

When another component, such as an operation or source, requires access to the configuration, it
will do so through instances of the `SingleConfigModule` class.

## Externalizing Single Configuration Object

Depending on how you want to organize your code, you might want to have a single configuration
object without reusing the `@Extension` annotated class. Reasons for doing this might range from
maintainability (you think that you might want to add more configurations in the future), separation
of concerns, or simply personal preference.

You can use the `@Configurations` annotation to do that. The same reworked example looks like this:

```java
@Extension(name="singleConfig")
@Configurations(Config.class) (1)
public class SingleConfigModule {
}

@Configuration(name="config") (2)
@Operations(Operations.class)
@Sources(MessageSources.class)
@ConnectionProviders({BasicAuthConnection.class, OAuthConnection.class})
public class Config {

  @Parameter
  private String someParameter;

  @Parameter
  private Integer numericParameter;

  public String getSomeParameter() {
    return someParameter;
  }

  public String getNumericParameter() {
    return numericParameter;
  }
}
```

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>Reference a <code>Config</code> class using the <code>@Configurations</code> annotation.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>Define a class that acts as a configuration and defines the parameters, plus all the other components such as operations, connections, and so on.</td></tr></tbody></table>

> [!TIP] Notice that the `@Configuration` annotation requires you to give the configuration a name.
> For modules with only one configuration, the name `config` is recommended.

## Defining Multiple Configurations

Let’s explain this one using the HTTP connector as an example.

There are two sides to implementing the HTTP protocol: to listen for requests and to send requests.
Each of these aspects not only requires very different sets of parameters, it also turns out that:

- To listen for request, you need to define an `<http:listener />` element that acts as a message
  source.

- To send a request, you need an `<http:request />` element that acts as an operation.

Because an application can contain many listener elements, the elements will only work when paired
with an `<http:listener-config />` that contains general settings about how the connection is to be
established and other behavioral parameters. The same happens with the requester operation, which is
paired with an `<http:requester-config />` element.

The code looks like this:

```java
@Extension(name="http")
@Configurations({HttpListenerConfig.class, HttpRequesterConfig.class}) (1)
public class HttpConnector {

}

@Configuration(name="listener") (2)
@ConnectionProviders(HttpListenerConnection.class)
@Sources(HttpListener.class)
public class HttpListenerConfig {

  /**
   * Base path to use for all requests that reference this config.
   */
  @Parameter
  @Optional
  @Expression(NOT_SUPPORTED)
  private String basePath;

  public String getBasePath() {
    return basePath;
  }
}

@Configuration(name="requester") (3)
@Operations(HttpRequester.class)
@ConnectionProviders(HttpRequesterConnection.class)
public class HttpRequesterConfig {

  // the requester parameters
}
```

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>The <code>@Extension</code> annotated class defines the two configurations.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>The <code>HttpListener</code> class defines the inbound connection and the message source that is exclusive to the listener feature.</td></tr><tr><td><i data-value="3"></i><b>3</b></td><td>The <code>HttpConfig</code> class defines the request operation and the outbound connection type.</td></tr></tbody></table>

> [!TIP] Notice that this time, the name used in the `Configuration` annotation doesn’t follow a
> specific default, but instead a descriptive name is used.

## Getting the Configuration Name

For logging or debugging reasons, you may want to know the name that this config instance has on the
application. For this, you can use the `@RefName` annotation. This annotation must be used on fields
of type `String`, and no two fields in the same class should bear this annotation. Here is an
example of how to use it.

In this example, you can see how to log the name of our component when it is getting initialized.
This way, you can have traceability of the different config instances.

```java
@Configuration(name="config")
@Operations(Operations.class)
public class Config implements Initialisable {

  private static final Logger LOGGER = LoggerFactory.getLogger(Config.class);

  @RefName (1)
  private String configName;

  @Parameter
  private String someParameter;

  public String getSomeParameter() {
    return someParameter;
  }

  @Override
  public void initialise(){
    LOGGER.debug("Initializing config with name: " + configName);
  }

}
```

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>The <code>@RefName</code> annotation signals that the name of the configuration used in the app should be injected to the field <code>configName</code>.</td></tr></tbody></table>

You can see a concrete example of a DSL to see what would happen:

```xml
<my-extension:config name="exampleConfig" someParameter="aParameter">
```

In this case, the variable `configName` would take the value "exampleConfig". When this config is
initialized, you will see this reflected on the logs with the message:
`Initializing config with name: exampleConfig`
