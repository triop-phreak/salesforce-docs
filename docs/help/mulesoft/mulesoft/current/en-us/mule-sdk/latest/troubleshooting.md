---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a45f6a83e446d8cb12801ed0a50a5adacd4bc81cb1ea9de1d424f206a5b2406b
title: Troubleshoot SDK Components and Operations - Mule 4
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-sdk/latest/troubleshooting.md
canonical_url: https://docs.mulesoft.com/mule-sdk/latest/troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cfc3dcf1fa59a1ba459f3a7666f4667f7f5dbc070d96a5e62c038c3fb4bd7d4f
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
---

# Troubleshoot SDK Components and Operations - Mule 4

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The following troubleshooting features are available starting from Mule SDK 1.4.

To troubleshoot Java SDK, learn how to enable logging (including verbose logging) and how to
interpret common error messages.

## Logging

Use logging to troubleshoot the following SDK components:

<table><colgroup><col> <col></colgroup><thead><tr><th>Component Name</th><th>Logging Capabilities</th></tr></thead><tbody><tr><td><p><a href="https://docs.mulesoft.com/mule-sdk/latest/sources">Source</a></p></td><td><p>Logs information about the source lifecycle, such as when the lifecycle starts and ends. In case of error and reconnection, the log provides the full stack trace associated with the raised exception. For cluster environments, the log provides source status information, which indicates whether it is the primary source or not.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/mule-sdk/latest/polling-sources">Polling Source</a></p></td><td><p>Logs information about items accepted and rejected by the source. In the case of rejection, the log contains information about the cause of the rejection.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/mule-sdk/latest/polling-sources#_watermarking">Polling Source Watermarking</a></p></td><td><p>Logs information about watermarking handling on polling sources. Because this process uses low-level logic, enable trace logging only when debugging or troubleshooting is necessary.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/mule-sdk/latest/connections#_pooling-strategy">Pooling Connection Provider</a></p></td><td><p>Logs information about connection management for pooling connection providers. This log provides connection pool status information as well as connection handling, which indicates when the pool retrieves and returns connections.</p></td></tr></tbody></table>

## Verbose Logging

Use verbose logging to troubleshoot SDK components to get information regarding their status or
behavior. Because of the high impact to application performance, limit verbose logging to testing
and troubleshooting operations.

Enable verbose logging in Anypoint Studio, or Anypoint Runtime Manager if using CloudHub APIs. In
both cases, the application’s log file logs the information.

### Enable Verbose Logging in Anypoint Studio

The following steps describe how to enable verbose logging using Anypoint Studio:

1.  Access Anypoint Studio and navigate to the **Package Explorer** view.

2.  Open your application’s project name.

3.  Open the `src/main/resources` path folder.

4.  Open the `log4j2.xml` file inside the folder.

    ![Folder structure of the log4j2 xml file](/mulesoft/current/en-us/mule-sdk/latest/_images/enable-sdk-logging-studio.png)

5.  Add an `<AsyncLogger>` tag inside the `<Loggers>` tag:

    ```xml
    <Loggers>
        ...
        <AsyncLogger name="<component's fully qualified name>" level="<logging level>"/>
        ...
    </Loggers>
    ```

    Use the following table as a reference for specifying the component’s fully qualified name:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Name</th><th>Fully Qualified Name</th><th>Log Level</th></tr></thead><tbody><tr><td><p>Source</p></td><td><p><code>org.mule.runtime.module.extension.internal.runtime.source.ExtensionMessageSource</code></p></td><td><p><code>DEBUG</code></p></td></tr><tr><td><p>Polling Source</p></td><td><p><code>org.mule.runtime.module.extension.internal.runtime.source.poll.PollingSourceWrapper</code></p></td><td><p><code>DEBUG</code></p></td></tr><tr><td><p>Polling Source Watermarking</p></td><td><p><code>org.mule.runtime.module.extension.internal.runtime.source.poll.PollingSourceWrapper</code></p></td><td><p><code>TRACE</code></p></td></tr><tr><td><p>Pooling Connection Provider</p></td><td><p><code>org.mule.runtime.core.internal.connection.PoolingConnectionHandler</code> <code>org.mule.runtime.core.internal.connection.PoolingConnectionManagementStrategy</code></p></td><td><p><code>DEBUG</code></p></td></tr></tbody></table>

    The following example shows how to add a fully qualified name to the `log4j2.xml` file to enable
    verbose logging for Source:

    ```xml
    <Loggers>
       ...
        <!-- Mule logger -->
        <AsyncLogger name="org.mule.runtime.core.internal.processor.LoggerMessageProcessor" level="INFO"/>
        <AsyncLogger name="org.mule.runtime.module.extension.internal.runtime.source.ExtensionMessageSource" level="DEBUG"/>
        <AsyncRoot level="INFO">
            <AppenderRef ref="file" />
        </AsyncRoot>
    </Loggers>
    ```

### Enable Verbose Logging in Anypoint Runtime Manager

The following steps describe how to enable verbose logging using Anypoint Runtime Manager:

1.  Access Anypoint Runtime Manager.

2.  Select the desired application.

3.  Go to **Settings** on the left pane.

4.  Go to the **Logging** tab.

    ![Logging tab in Runtime Manager](/mulesoft/current/en-us/mule-sdk/latest/_images/enable-sdk-logging-runtime-manager.png)

5.  Add the component’s fully qualified name and the logging level (DEBUG or TRACE). Refer to the
    table that shows how to specify the component’s fully qualified name.

6.  Click **Apply Changes**.

## Logging Examples

The following examples show expected logs for SDK components:

- [Source Logging Example](#source-logging-example)

- [Polling Source Logging Example](#polling-source-logging-example)

- [Polling Source Watermarking Logging Example](#polling-source-watermarking-logging-example)

- [Pooling Connection Provider Logging Example](#pooling-connection-provider-logging-example)

The logs in these examples are from a Mule application that consists of an FTP Connector source that
lists files in an FTP server and a logger that logs the name of the file it processes.

![Mule flow in Studio that shows FTP Connector source and Logger](/mulesoft/current/en-us/mule-sdk/latest/_images/troubleshooting-app.png)

### Source Logging Example

The following example shows logs for Source:

```none
org.mule.runtime.module.extension.internal.runtime.source.ExtensionMessageSource: Message source 'listener' on flow 'ftp-troubleshooting-examples' threw exception. Attempting to reconnect...
org.mule.runtime.module.extension.internal.runtime.source.ExtensionMessageSource: Message source 'listener' on flow 'ftp-troubleshooting-examples' successfully reconnected
org.mule.runtime.module.extension.internal.runtime.source.ExtensionMessageSource: Message source 'listener' on flow 'ftp-troubleshooting-examples' could not be reconnected. Will be shutdown.
org.mule.runtime.module.extension.internal.runtime.source.ExtensionMessageSource: Message source 'listener' on flow 'ftp-troubleshooting-examples' is stopping
```

### Polling Source Logging Example

The following example shows logs for Polling Source:

```none
org.mule.runtime.module.extension.internal.runtime.source.poll.PollingSourceWrapper: Item with id:[/ftp-example.json] is accepted
org.mule.runtime.module.extension.internal.runtime.source.poll.PollingSourceWrapper: Item with id:[/ftp-example.json] is rejected with status:[FILTERED_BY_WATERMARK]
```

### Polling Source Watermarking Logging Example

The following example shows logs for Polling Source Watermarking:

```none
org.mule.runtime.module.extension.internal.runtime.source.poll.PollingSourceWrapper: A new watermark maximum has been found when processing item with id /ftp-example.json for source in flow ftp-troubleshooting-examples
```

### Pooling Connection Provider Logging Example

The following example shows logs for Pooling Connection Provider:

```none
org.mule.runtime.core.internal.connection.PoolingConnectionManagementStrategy: Acquiring connection org.mule.extension.ftp.internal.connection.FtpFileSystem@1a0c776f from the pool FTP_Config-5e20b7d9-417d-4307-ab4c-9ef3e7ae4d9b
org.mule.runtime.core.internal.connection.PoolingConnectionManagementStrategy: Status for pool FTP_Config-5e20b7d9-417d-4307-ab4c-9ef3e7ae4d9b: 1 connections are active out of 5 max active limit, 0 connections are idle out of 5 max idle limit
```

## Error: Cannot Find org.mule.sdk.api Classes

Java SDK throws errors such as `Cannot access XYZ class file: XYZ not found` or
`Cannot find symbol: method someMethod() location: variable someVar of type XYZ`, in which XYZ is a
class from the `org.mule.sdk.api` package.

For example:

\[ERROR\] Failed to execute goal org.apache.maven.plugins:maven-compiler-plugin:3.8.1:compile
(default-compile) on project : Compilation failure:

cannot access org.mule.sdk.api.runtime.streaming.StreamingHelper \[ERROR\] class file for
org.mule.sdk.api.runtime.streaming.StreamingHelper not found

cannot find symbol \[ERROR\] symbol: method
resolveCursors(java.util.HashMap<java.lang.String,java.lang.Object>,boolean) \[ERROR\] location:
variable streamingHelper of type org.mule.runtime.extension.api.runtime.streaming.StreamingHelper

The `org.mule.sdk.api` package is not supported when using `mule-modules-parent` version 1.4.0 or
earlier, or when targeting a Minimum Mule Version of 4.4.0 or earlier.

To fix this error, either:

- Upgrade to `mule-java-extension-parent` version 1.11.0 or later and use
  [Forward Compatibility](https://docs.mulesoft.com/mule-sdk/latest/forward-compatibility) to properly configure your module’s Minimum Mule
  Version

- If you must support older Mule versions without forward compatibility, use the equivalent classes
  from the `org.mule.runtime.extension.api` package instead

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [Known Issues](https://help.salesforce.com/s/issues)
