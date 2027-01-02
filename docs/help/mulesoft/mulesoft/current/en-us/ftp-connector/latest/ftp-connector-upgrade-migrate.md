---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e3db05ba667b963d83d15e38c06338b5ff50ed456c7bbbbdb0d7fc6d22bd51f8
title: Upgrading and Migrating FTP Connector to Version 3.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/ftp-connector/latest/ftp-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/ftp-connector/latest/ftp-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 17eacf3dfed6094ed09a14114795c82cbfd30c80b9b013044d023123158a6c46
description: MuleSoft Documentation Site
products:
  - FTP Connector
release: "3.0"
latest: true
---
---
product: FTP Connector
version: 3.0
is-latest-version: true
---

# Upgrading and Migrating FTP Connector to Version 3.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Upgrade Anypoint Connector for FTP (FTP Connector) to version 3.x.

## Supported Upgrade Paths

<table><colgroup><col> <col></colgroup><thead><tr><th>From Version</th><th>To Version</th></tr></thead><tbody><tr><td><div><div><p>2.x</p></div></div></td><td><div><div><p>3.0.x</p></div></div></td></tr></tbody></table>

## Changes in This Release

- This connector is now compatible with Java 17 only.

- The connector runs on a shared FTP engine that FTPS Connector 3.0.0 also uses. FTP Connector no
  longer shares its internal packages with other connectors. Only types in the
  `org.mule.connectors.ftp.api`, `org.mule.connectors.ftp.api.ftp`,
  `org.mule.connectors.ftp.api.matchers`, and `org.mule.connectors.ftp.api.proxy` packages are
  available to your app. FTP Connector 3.x and FTPS Connector 2.x can’t run in the same app. Upgrade
  both connectors to 3.0.0 together.

- These time unit parameters are renamed. The old names fail deployment with an XML validation
  error.

  - In `ftp:connection`, **Connection Timeout Unit** (`connectionTimeoutUnit`) is now **Connection
    Timeout Time Unit** (`connectionTimeoutTimeUnit`), and **Response Timeout Unit**
    (`responseTimeoutUnit`) is now **Response Timeout Time Unit** (`responseTimeoutTimeUnit`).

  - In `ftp:config`, the **Read** operation, and the **On New or Updated File** source, **Time
    Between Size Check Unit** (`timeBetweenSizeCheckUnit`) is now **Time Between Size Check Time
    Unit** (`timeBetweenSizeCheckTimeUnit`).

  - `timeUnit` on `ftp:matcher` is replaced by two attributes. `notUpdatedInTheLastTimeUnit`
    qualifies **Not Updated In The Last**, and `updatedInTheLastTimeUnit` qualifies **Updated In The
    Last**. Both default to `SECONDS`, which is the same default `timeUnit` had in 2.x. An app that
    still sets `timeUnit` fails XML validation.

    See [FTP Connection](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Config_Connection), [Read](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Read), and
    [On New or Updated File](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Listener).

- The default value of **Time Between Size Check Time Unit** (`timeBetweenSizeCheckTimeUnit`) in the
  connector configuration is now `SECONDS`. The **Read** operation and the **On New or Updated
  File** source use the configuration values unless you set them on the operation or source. See
  [Config](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Config), [Read](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Read), and
  [On New or Updated File](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Listener).

- The `FTP:FILE_NOT_FOUND` error type is removed. The connector never raised it. An app with an
  error handler that references `FTP:FILE_NOT_FOUND` fails to deploy. Use `FTP:ILLEGAL_PATH`
  instead. See [Understand Common Throws](https://docs.mulesoft.com/ftp-connector/latest/ftp-troubleshooting#common-throws).

- When the FTP server rejects **Read**, **Write**, **Delete**, **List**, **Rename**, or **Create
  Directory** with reply code 450, 550, or 553, the connector now classifies the error by the reply
  text:

  - A reply that indicates missing permission raises `FTP:ACCESS_DENIED`.

  - A reply that indicates a missing file raises `FTP:ILLEGAL_PATH`, the same error the connector
    raises when it detects a missing path itself.

  - A reply the connector can’t classify raises the same generic error from 2.x.

    In 2.x, these server rejections were `MULE:UNKNOWN`. Error handlers that catch `MULE:UNKNOWN`
    for permission failures no longer catch them. Catch `FTP:ACCESS_DENIED` instead. Handlers that
    catch `ANY` aren’t affected. The error message text is unchanged. See
    [Read](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Read), [Write](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Write),
    [Delete](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Delete), [List](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#List),
    [Rename](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Rename), and [Create Directory](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#CreateDirectory).

- When the server reply starts with the path followed by a colon, for example
  `550 /a.txt: Permission denied`, the connector classifies the error using only the text after the
  path. A relative path that contains spaces isn’t recognized as a path, so the whole reply text is
  used. If that text contains words the connector uses as hints, the error type can be wrong. See
  [Understand Common Throws](https://docs.mulesoft.com/ftp-connector/latest/ftp-troubleshooting#common-throws).

- A **Write** operation that the server denies now fails immediately with `FTP:ACCESS_DENIED`,
  instead of after **Response Timeout**. See [Write](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Write).

- If the directory configured in the **On New or Updated File** source doesn’t exist when the source
  starts, the source fails with `FTP:ILLEGAL_PATH`. See
  [On New or Updated File](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Listener).

- When the HTTPS tunnel proxy presents an untrusted certificate, the connection fails with
  `FTP:CONNECTIVITY`. FTP Connector doesn’t define a TLS handshake error type. See
  [Configure a Proxy](https://docs.mulesoft.com/ftp-connector/latest/ftp-connector-proxy).

- If the configured **Working Directory** (`workingDir`) doesn’t exist, the connection fails when
  it’s established with `FTP:FILE_DOESNT_EXIST`. If the path is a file, the connection fails with
  `FTP:FILE_IS_NOT_DIRECTORY`. Both are children of `FTP:CONNECTIVITY`, so **Test Connection** and
  reconnection strategies apply. In 2.x, the connection succeeded and operations that use relative
  paths failed later with `FTP:ILLEGAL_PATH`. See
  [FTP Connection](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Config_Connection).

- When the server refuses to create a directory with reply code 450, 550, or 553 and the reply text
  doesn’t explain the cause, the connector raises `FTP:ACCESS_DENIED`. This applies to **Create
  Directory** and to parent directories that **Write**, **Copy**, and **Move** create. See
  [Create Directory](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#CreateDirectory), [Write](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Write),
  [Copy](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Copy), and [Move](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Move).

- The **Delete** operation now raises `FTP:FILE_LOCK` when the file is locked by another operation
  in the app, for example a **Read** operation with **Lock** set to `true`. In 2.x, this failure was
  `MULE:UNKNOWN`. See [Delete](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Delete).

- **Proxy host** (`host`) is now required in `ftp:http-tunnel-proxy` and `ftp:https-tunnel-proxy`.
  **Proxy port** (`port`) now defaults to `3128`. In Anypoint Studio and Anypoint Code Builder, the
  proxy settings are in the **Proxy** tab. See [Configure a Proxy](https://docs.mulesoft.com/ftp-connector/latest/ftp-connector-proxy),
  [Http Tunnel Proxy](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#HttpTunnelProxy), and
  [Https Tunnel Proxy](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#HttpsTunnelProxy).

- **Primary Node Only** (`primaryNodeOnly`) now defaults to `true`. In a cluster, including CloudHub
  2.0, only the primary node polls the directory. In 2.x, every worker polled. To poll on every
  node, set `primaryNodeOnly="false"`. **Time Between Size Check** and **Time Between Size Check
  Time Unit** are on the **Advanced** tab. When **Matcher** rejects a file, only that file is
  skipped. The source returns the polling connection before it dispatches files. Each file stream
  and each post action (**Auto delete**, **Move to directory**, and **Rename to**) uses its own
  connection. See [On New or Updated File](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Listener).

- In Anypoint Studio and Anypoint Code Builder, the connector is named **FTP Connector - Mule 4**,
  the same name used in Anypoint Exchange. See
  [Using Anypoint Studio to Configure FTP Connector](https://docs.mulesoft.com/ftp-connector/latest/ftp-studio-configuration).

- Operations, the **On New or Updated File** source, and their parameters include summaries and
  examples. See [FTP Connector Reference](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation).

- These changes affect only custom Java code or DataWeave code that references connector classes
  directly. `FtpFileAttributes` is immutable and no longer has setter methods. Although its fields
  (`name`, `path`, `size`, `timestamp`, `directory`, `regularFile`, and `symbolicLink`) are
  unchanged, the package name changed, so attributes that FTP Connector 2.x stored can’t be read by
  3.0.0. `FileMatcher` no longer has a `build()` method. These classes are removed from the exported
  API: `FileError`, `PredicateType`, `UriUtils`, `FTPConnectionException`,
  `FileAlreadyExistsException`, `FileBeingModifiedException`, `DeletedFileWhileReadException`,
  `IllegalPathException`, `NullFilePayloadPredicate`, and `PathMatcherPredicate`. See
  [Ftp File Attributes](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#FtpFileAttributes) and
  [Matcher](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Matcher).

- The **On New or Updated File** source now returns its connection to the pool before it dispatches
  files, and reads each file and runs each post action (**Auto delete**, **Move to directory**, and
  **Rename to**) on its own connection. Previously, a flow under back pressure or a small connection
  pool could leave the source waiting for a connection that the source itself held. See
  [On New or Updated File](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Listener).

- When **Matcher** rejects a file during a poll, the **On New or Updated File** source now skips
  only that file. Previously, the source stopped processing the remaining files of that poll. See
  [On New or Updated File](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Listener) and [Matcher](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation#Matcher).

- These libraries are upgraded:

  - The `commons-net` library is upgraded to version 3.13.0.

  - The `commons-lang3` library is upgraded to version 3.22.0.

  - The `commons-io` library is upgraded to version 2.22.0.

## Requirements

Ensure that you meet these requirements before you perform the upgrade:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>Java</p></td><td><p>17</p></td></tr></tbody></table>

## Upgrade Prerequisites

Before you perform the upgrade, create a backup of your files, data, and configuration in case you
need to restore to the previous version.

## Upgrade Steps

Follow these steps to perform the upgrade:

1.  In Anypoint Studio, create a Mule project.

2.  In **Mule Palette**, click **Search in Exchange**.

3.  In **Add Dependencies to Project**, enter `ftp` in the search field.

4.  In **Available modules**, select **FTP Connector - Mule 4** and click **Add**.

5.  Click **Finish**.

6.  Verify that the FTP Connector dependency version is 3.0 in the `pom.xml` file in the Mule
    project.

7.  If the app also uses FTPS Connector, upgrade it to version 3.0.

Studio upgrades the connector automatically.

## Post-Upgrade Steps

After you install the latest version of the connector, update your app:

1.  Rename `connectionTimeoutUnit`, `responseTimeoutUnit`, and `timeBetweenSizeCheckUnit` to
    `connectionTimeoutTimeUnit`, `responseTimeoutTimeUnit`, and `timeBetweenSizeCheckTimeUnit`.

2.  On each `ftp:matcher`, replace `timeUnit` with `notUpdatedInTheLastTimeUnit`,
    `updatedInTheLastTimeUnit`, or both.

3.  If the connector configuration sets **Time Between Size Check** without a unit, set
    `timeBetweenSizeCheckTimeUnit="MILLISECONDS"` to keep the 2.x timing.

4.  Replace error handlers for `FTP:FILE_NOT_FOUND` with `FTP:ILLEGAL_PATH`.

5.  Replace error handlers that catch `MULE:UNKNOWN` for permission failures with handlers for
    `FTP:ACCESS_DENIED`.

6.  Set **Proxy host** in every HTTP or HTTPS tunnel proxy configuration.

7.  Verify that the **Working Directory** of every connection exists on the server and is a
    directory.

8.  In a cluster, including CloudHub 2.0, set `primaryNodeOnly="false"` on each **On New or Updated
    File** source that must poll on every worker. In 3.0, only the primary node polls by default.

9.  Update custom Java code and DataWeave that reference `org.mule.extension.ftp` to
    `org.mule.connectors.ftp`. Attributes that FTP Connector 2.x stored can’t be read by 3.0.0,
    because the `FtpFileAttributes` package changed.

10. Update custom Java code that uses the removed classes, the `FtpFileAttributes` setter methods,
    or `FileMatcher.build()`.

## Verify the Upgrade

After you install the latest version of the connector, follow these steps to verify the upgrade:

1.  In Studio, verify that there are no errors in the **Problems** or **Console** views.

2.  Verify that there are no problems in the project `pom.xml` file.

3.  Test the connection to verify that the operations work.

## Revert the Upgrade

If it is necessary to revert to the previous version of FTP Connector, change the
`mule-ftp-connector` dependency version in the project’s `pom.xml` file to the previous version, and
restore the 2.x parameter names in the app’s XML. If the app uses FTPS Connector, revert it to 2.x
as well.

You must update the project’s `pom.xml` file in Anypoint Studio.

## See Also

- [FTP Connector Reference](https://docs.mulesoft.com/ftp-connector/latest/ftp-documentation)

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
