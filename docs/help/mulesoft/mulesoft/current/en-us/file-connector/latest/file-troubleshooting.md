---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4dea55ac161ce137b48b604ac70a82c0762e32e3b53217f3adf90e97981e56d5
title: Troubleshooting File Connector
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/file-connector/latest/file-troubleshooting.md
canonical_url: https://docs.mulesoft.com/file-connector/latest/file-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 62a5b695acdf902c20bdd94434597d6be84673d4c14f2f8ef8e36066a19b8293
description: MuleSoft Documentation Site
products:
  - File Connector
release: "1.5"
latest: true
---
---
product: File Connector
version: 1.5
is-latest-version: true
---

# Troubleshooting File Connector

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To troubleshoot Anypoint Connector for File (File Connector), become familiar with the information
about troubleshooting Mule application issues.

## Troubleshoot Mule Application Issues

Sometimes you are not sure why the application is failing and you require a better understanding of
what is going on in the app’s interaction with the File system.

To resolve this error:

- Use the configuration file to increase the logging level on the server side.

- Try to replicate the issue using a File client, for example, Cyberduck or Filezilla. If the issue
  also occurs with these clients, then it is likely that the issue is not related to the Mule app.

- Get better and more detailed logs on the Mule app side by enabling verbose logging for File
  Connector and for the JSCH driver:

  1.  Access Anypoint Studio and navigate to the **Package Explorer** view.

  2.  Open your application’s project name.

  3.  Open the `src/main/resources` path folder.

  4.  Open the `log4j2.xml` file inside the folder.

  5.  If the following line is already in the `log4j2.xml` file, uncomment it to enable it;
      otherwise, add it:

      ```xml
          <AsyncLogger name=“org.mule.extension.file” level=“TRACE”/>
      ```

  6.  Add the following argument to your run configuration:

      \`-M-Djavax.net.debug=ssl,handshake\`

- Try to minimize or remove unnecessary DataWeave data transformations (you could even use hard
  coded data) to minimize the app’s complexity and determine whether the issue is with the
  interaction between the app and the File system.

For additional information about enabling verbose logging for SDK components in your Mule
application, see the [Troubleshooting SDK components](https://docs.mulesoft.com/mule-sdk/latest/troubleshooting)
documentation.

## Troubleshooting Out Of Memory with Repeatable File Store Iterable

In some cases where the file folder contains large files, and you set the **Streaming strategy**
field to the **Repeatable file store iterable (Default)** option for the **List** operation, the
Mule application might throw a `java.lang.OutOfMemoryError` message.

To avoid this issue, set the **Streaming strategy** field from **Repeatable file store iterable
(Default)** to the **No repeatable iterable** option.

For additional information about repeatable file store, refer to
[Repeatable File Store](https://docs.mulesoft.com/mule-runtime/latest/tuning-repeatable-nonrepeatable#file-store-repeatable-stream).

For additional information about disabling repeatable streaming, refer to
[Disable repeatable streaming](https://docs.mulesoft.com/mule-runtime/latest/streaming-about#disable_repeatable_streaming).

## Understand Common Throws

Here is a list of common throw messages and how to interpret them:

- FILE:CONNECTIVITY

The connection to the file server is no longer valid. Apply a reconnection policy if defined in the
application setup.

- FILE:ILLEGAL\_PATH

The **createParentDirectories** property is set to `false` and neither the target path nor its
parent exists.

- FILE:FILE\_ALREADY\_EXISTS

The target file already exists and the **overwrite** property is set to `false`.

- FILE:RETRY\_EXHAUSTED

The maximum number of retries for the operation is reached.

- FILE:ACCESS\_DENIED

A File Connector operation attempted to access a file or a path and performed an action for which
the user does not have permission.

- FILE:FILE\_LOCK

An attempt to lock a file was unsuccessful.

- FILE:ILLEGAL\_CONTENT

The **Write** operation received invalid content to write.

## See Also

- [File Connector Reference](https://docs.mulesoft.com/file-connector/latest/file-documentation)

- [Salesforce Help](https://help.salesforce.com)

- [Known Issues](https://help.salesforce.com/s/issues)
