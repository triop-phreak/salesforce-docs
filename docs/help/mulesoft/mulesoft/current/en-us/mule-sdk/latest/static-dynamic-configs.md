---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 56cc7c17a3d1e6143b1a317777ca8e8a35357ca469f9573dcc161e11dd3ee064
title: Dynamic Configurations
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-sdk/latest/static-dynamic-configs.md
canonical_url: https://docs.mulesoft.com/mule-sdk/latest/static-dynamic-configs
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5748ac65a9b08be617bf32b1873f23d8d5e6fae72958b89a0e11be6fa2fa10c6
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
keywords: mule, sdk, config, dynamic, multitenant, multitenancy
---

# Dynamic Configurations

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The need to use expressions in a configuration parameter is a common one. Typical use cases are:

- Multi-Tenancy: Credentials or any other setting might change depending on the active user.

- Dynamic endpoints: Different destinations are used depending on the routed message.

- Dynamic settings: For example, a timeout might change depending on the destination of the message.

## Static Configurations

A configuration is static when none of its parameters are assigned an expression (even if those
parameters do support expressions), for example:

Example: Static Configuration

```xml
<ftp:config name="ftp" defaultWriteEncoding="UTF-8">
  <ftp:connection username="foo" password="mySecret" />
</ftp:connection>
```

All the parameters in the example have fixed values, so this configuration is static.

Note that there is a difference between a parameter with a value that is not an expression and a
parameter that does not accept expressions. The former might accept an expression as a value.

## Dynamic Configurations

In dynamic configurations, at least one parameter has an expression, for example:

Example: Dynamic Configuration

```xml
<ftp:config name="ftp" defaultWriteEncoding="#[attributes.queryParams.encoding]">
  <ftp:connection username="foo" password="mySecret" />
</ftp:connection>
```

This configuration is dynamic because the `defaultWriteEncoding` can resolve to a different value
for each execution.

Here is another dynamic configuration:

Example: Multi-tenancy

```xml
<ftp:config name="ftp" defaultWriteEncoding="UTF-8">
  <ftp:connection username="#[ftpUser]" password="#[ftpPassword]" />
</ftp:connection>
```

This example shows how to configure multi-tenancy. Expressions in connection parameters also resolve
into dynamic configurations.

## Dynamic Configuration Lifecycle

Static and dynamic configurations have very different lifecycles. For static configurations, a
single instance is created and used each time it is needed.

Dynamic configurations have a different behavior. Each time an operation that points to a dynamic
configuration is executed, all the parameters in the configuration are evaluated. A configuration
instance is created for each unique set of resolved parameters. In that way, each time the same
values are resolved, the same instance is returned, but for each different set of values, a
different instance is created.

## Dynamic Configuration Expiration

Although it is easy to create dynamic configurations, you still need a configurable mechanism for
disposing the configuration instances that are no longer needed (or that have been idle for a
certain period). This is critical to prevent out-of-memory (OOM) issues.

Returning to the [FTP multi-tenant](#multi_tenancy) example, the worst case scenario mandates that a
new configuration instance is produced on a per-message basis. Depending on the app, these instances
not be needed once the transfer is completed.

By default, dynamic instances of any configuration element are automatically disposed of between 5
to 10 minutes after the configuration has been idle. This is because the disposal depends not only
on the configuration’s expiration time, which is set to 5 minutes by default, but also on the
frequency of the Expiration Monitor, which runs every 5 minutes and ultimately performs the
disposal.

> [!TIP] The instance is inactive if no operation has started _or finished_ in that lapse. If an FTP
> transfer started 6 minutes ago, but the file is too big, and the transfer is still in progress,
> that configuration will not be expire.

SDK-based modules also support specifying custom timeouts for specific config definitions. This is
something that the module user might do to fine-tune an app to handle cases where the default
timeout is known to be too short or too long. The following example lowers the timeout to 30
seconds:

Example: Modifying a Timeout

```xml
<ftp:config name="ftp" defaultWriteEncoding="UTF-8">
  <expiration-policy maxIdleTime="30" timeUnit="SECONDS" />
  <ftp:connection username="#[ftpUser]" password="#[ftpPassword]" />
</ftp:connection>
```

> [!TIP] No particular action is required from you for the `<expiration-policy />` element to be
> available. The SDK does this automatically.

It is also possible to configure the global default at an app level so that any dynamic
configuration has a different default. You set this up through the `<configuration>` element in the
[Mule DSL](https://docs.mulesoft.com/mule-runtime/latest/about-mule-configuration), which is provided for you in
Anypoint Studio:

```xml
<mule>
  <configuration>
    <dynamic-config-expiration>
      <expiration-policy maxIdleTime="30" timeUnit="SECONDS" />
    </dynamic-config-expiration>
  </configuration>
</mule>
```

Finally, it is also possible to set the frequency at which the runtime checks for and disposes of
configurations that have expired (default is 5 minutes). This cannot occur on a config-by-config
basis, only at the app level. The following example not only sets the default expiration time to 30
SECONDS, it also makes the runtime check every 1 minute.

```xml
<mule>
  <configuration>
    <dynamic-config-expiration frequency="1" timeUnit="MINUTES">
      <expiration-policy maxIdleTime="30" timeUnit="SECONDS" />
    </dynamic-config-expiration>
  </configuration>
</mule>
```
