---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 822c1eaf94b52b081046be8359375ef690ea9d0f44211b27f52d7d99f91bf513
title: FTPS Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/connector-ftps.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/connector-ftps
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f387bcad31a9da842cd53ce380f38950a9ce3d1cfdd4dadba778d13f5c683c27
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# FTPS Connector Release Notes

Support Category: [Premium](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for FTPS (FTPS Connector) connects to FTP servers as FTP Connector but adds support for Transport Layer Security (TLS).

Guide: [FTPS Connector User Guide](https://docs.mulesoft.com/ftps-connector/latest/)

## [](#3-0-0)3.0.0

**December 2, 2026**

### What’s New

- This connector is now compatible with Java 17 only.
- FTPS Connector 3.0 requires Mule runtime 4.9.0 or later and Java 17. Apps that run on Mule 4.8 or earlier, or on Java 8 or 11, must stay on FTPS Connector 2.x. In Anypoint Studio, the connector is listed as **FTPS Connector - Mule 4**.
- FTPS Connector is now a standalone connector, so the app no longer bundles plaintext FTP. If the app uses `ftp:*` operations or configurations and depends only on FTPS Connector, add FTP Connector to the app explicitly. Otherwise, the app fails to deploy with an unknown namespace error. An FTP configuration that uses an FTPS connection (`ftps:connection` inside `ftp:config`) fails to deploy. Use `ftps:config` instead. Upgrade FTP Connector and FTPS Connector to 3.0 together. FTPS Connector 3.0 works with FTP Connector 2.0.4 or 3.0. For more information, see [Upgrading and Migrating FTPS Connector to Version 3.0](https://docs.mulesoft.com/ftps-connector/latest/ftps-connector-upgrade-guide).
- On Mule 4.13.0 and later, you can reuse the control-channel TLS session on data channels through the JDK security provider, without the Bouncy Castle security providers, so the connector doesn’t register Bouncy Castle for every app on the JVM. This path is opt-in. In CloudHub 1.0 and CloudHub 2.0, set the application property `jdk.tls.client.enableSessionTicketExtension` to `false`. In Anypoint Studio and Anypoint Code Builder, add `-M-Djdk.tls.client.enableSessionTicketExtension=false` to the runtime arguments. In a standalone or hybrid runtime, add `-Djdk.tls.client.enableSessionTicketExtension=false` to the JVM arguments. If the JDK provider can’t resume the session, the transfer fails with the message `Failed to resume SSL/TLS session through the JDK provider`. The connector falls back to Bouncy Castle only when Bouncy Castle created the sockets. Otherwise, including in FIPS mode, the connector reuses TLS sessions through Bouncy Castle, as in 2.x. For the full conditions, including Extended Master Secret and TLS 1.3, see [Configure Java JDK for Session Reuse](https://docs.mulesoft.com/ftps-connector/latest/ftps-studio-configuration#configure-java).
- The connector packages moved from `com.mulesoft.extension.ftps.` **to `com.mulesoft.connectors.ftps.`**. Only `com.mulesoft.connectors.ftps.api.ftp`, `com.mulesoft.connectors.ftps.api.matchers`, `com.mulesoft.connectors.ftps.api.mode`, and `com.mulesoft.connectors.ftps.api.proxy` are exported. Custom Java code that references the 2.x classes, or `org.mule.extension.ftp.` **classes through FTPS Connector, fails to compile or load. Update it to use `com.mulesoft.connectors.ftps.api.`**. For more information, see [Upgrading and Migrating FTPS Connector to Version 3.0](https://docs.mulesoft.com/ftps-connector/latest/ftps-connector-upgrade-guide).
- The time unit parameters are renamed. The old names fail deployment with an XML validation error. In Anypoint Studio, the old names are flagged after you update the connector version.
    
    - In `ftps:connection`, **Connection Timeout Unit** (`connectionTimeoutUnit`) is now **Connection Timeout Time Unit** (`connectionTimeoutTimeUnit`), and **Response Timeout Unit** (`responseTimeoutUnit`) is now **Response Timeout Time Unit** (`responseTimeoutTimeUnit`). For more information, see [FTPS Connection](https://docs.mulesoft.com/ftps-connector/latest/ftps-documentation#Config_Connection).
    - In the connector configuration, the **Read** operation, and the **On New or Updated File** source, **Time Between Size Check Unit** (`timeBetweenSizeCheckUnit`) is now **Time Between Size Check Time Unit** (`timeBetweenSizeCheckTimeUnit`). For more information, see [Config](https://docs.mulesoft.com/ftps-connector/latest/ftps-documentation#Config), [Read](https://docs.mulesoft.com/ftps-connector/latest/ftps-documentation#Read), and [On New or Updated File](https://docs.mulesoft.com/ftps-connector/latest/ftps-documentation#Listener).
    - On `ftps:matcher`, **Time Unit** (`timeUnit`) is replaced by **Not Updated In The Last Time Unit** (`notUpdatedInTheLastTimeUnit`) and **Updated In The Last Time Unit** (`updatedInTheLastTimeUnit`). Both default to `SECONDS`, the same default as in 2.x. An app that still sets `timeUnit` fails XML validation. For more information, see [Matcher](https://docs.mulesoft.com/ftps-connector/latest/ftps-documentation#Matcher).
- The default value of **Time Between Size Check Time Unit** (`timeBetweenSizeCheckTimeUnit`) in the connector configuration is now `SECONDS`, instead of `MILLISECONDS`. For example, `timeBetweenSizeCheck="2"` without a unit now waits 2 seconds instead of 2 milliseconds. To keep the 2.x timing, set `timeBetweenSizeCheckTimeUnit="MILLISECONDS"`. The **Read** operation and the **On New or Updated File** source use the configuration values unless you set them on the operation or source.
- In **Ftps explicit mode**, **PROT Settings** (`protSetting`) now defaults to `PRIVATE`. The connector sends `PBSZ 0` and `PROT P` after login and encrypts the data channel. In 2.x, when **PROT Settings** wasn’t set, the data channel stayed clear. If the FTPS server rejects `PROT P`, the connection fails with the message `There was an error while trying to set the PROT Setting to P (PRIVATE)`. To keep the 2.x behavior, set `protSetting="CLEAR"` on `ftps:ftps-explicit-mode`. When the data channel is clear, the connector logs `CLEAR PROT Setting selected, data will be sent in plain text through the data channel` once per configuration at WARN. In 2.1.3, this warning was logged only in FIPS mode. For more information, see [Ftps Explicit Mode](https://docs.mulesoft.com/ftps-connector/latest/ftps-documentation#FtpsExplicitMode).
- In **Ftps implicit mode**, if the server rejects `PROT P`, the connection now fails with the message `There was an error while trying to encrypt the data channel (PROT P)`. In 2.x, the connector logged a warning and continued with a clear data channel. Implicit mode has no clear fallback. For more information, see [Ftps Implicit Mode](https://docs.mulesoft.com/ftps-connector/latest/ftps-documentation#FtpsImplicitMode).
- **Primary Node Only** (`primaryNodeOnly`) on the **On New or Updated File** source now defaults to `true`. In a cluster, including CloudHub 2.0, only the primary node polls the directory. To poll on every node as in 2.x, set `primaryNodeOnly="false"` on the source. Watermark resolution is one minute, the same as in 2.x. When **Watermark Enabled** is true and the server doesn’t return a modification timestamp for a file, the watermark is ignored for that file and a warning is logged. For more information, see [On New or Updated File](https://docs.mulesoft.com/ftps-connector/latest/ftps-documentation#Listener).
- If the configured **Working Directory** (`workingDir`) doesn’t exist, the connection now fails when it’s established with `FTPS:FILE_DOESNT_EXIST` and the message `The configured workingDir '<path>' doesn’t exist`. If the path is a file, the connection fails with `FTPS:FILE_IS_NOT_DIRECTORY` and the message `The configured workingDir '<path>' is not a directory`. Both are children of `FTPS:CONNECTIVITY`. If the path is a directory the user can’t enter, the connection fails with `FTPS:CONNECTIVITY` and the message `Access denied to the configured workingDir '<path>'`. In 2.x, an invalid working directory was ignored and later operations ran in the wrong directory. For more information, see [FTPS Connection](https://docs.mulesoft.com/ftps-connector/latest/ftps-documentation#Config_Connection).
- The new `FTPS:TLS_HANDSHAKE_FAILED` error type is raised when the TLS handshake with the FTPS server or with an HTTPS tunnel proxy fails, for example because the server certificate isn’t trusted, the host name doesn’t match, the certificate is expired, or no protocol or cipher suite can be agreed. `FTPS:TLS_HANDSHAKE_FAILED` is a child of `FTPS:CONNECTIVITY`. In 2.x, TLS handshake failures raised `FTPS:INVALID_CREDENTIALS`. Error handlers that catch only `FTPS:INVALID_CREDENTIALS` no longer catch TLS failures. Catch `FTPS:TLS_HANDSHAKE_FAILED` or `FTPS:CONNECTIVITY` instead. For more information, see [Understand Common Throws](https://docs.mulesoft.com/ftps-connector/latest/ftps-troubleshooting#common-throws).
- The `FTPS:FILE_NOT_FOUND` error type is removed. The connector never raised it. An app with an error handler that references `FTPS:FILE_NOT_FOUND` fails to deploy. Use `FTPS:ILLEGAL_PATH` instead. For more information, see [Understand Common Throws](https://docs.mulesoft.com/ftps-connector/latest/ftps-troubleshooting#common-throws).
- When the FTPS server rejects a file action with reply code 450, 550, or 553, the connector classifies the error by the reply text. A reply that indicates missing permission, such as `Permission denied`, `Access denied`, `Not authorized`, or `Forbidden`, raises `FTPS:ACCESS_DENIED`. `FTPS:ACCESS_DENIED` is not a child of `FTPS:CONNECTIVITY`. A reply that indicates a missing file, such as `No such file`, `Not found`, or `Does not exist`, raises `FTPS:ILLEGAL_PATH`. A reply the connector can’t classify keeps the same generic error as in 2.x. In 2.x, these server rejections surfaced as `MULE:UNKNOWN`. Error handlers that catch only `FTPS:CONNECTIVITY` or `MULE:UNKNOWN` no longer catch permission failures. Catch `FTPS:ACCESS_DENIED` instead. Handlers that catch `ANY` aren’t affected. For more information, see [Understand Common Throws](https://docs.mulesoft.com/ftps-connector/latest/ftps-troubleshooting#common-throws).
- When the server refuses to create a directory with reply code 450, 550, or 553 and the reply text doesn’t explain the cause, for example `550 Create directory operation failed.`, the connector raises `FTPS:ACCESS_DENIED` if the path is still missing. If a file already occupies that name, the connector raises `FTPS:ILLEGAL_PATH`. This applies to **Create Directory** and to operations with **Create Parent Directories** set to true. For more information, see [Create Directory](https://docs.mulesoft.com/ftps-connector/latest/ftps-documentation#CreateDirectory).
- **Read** and **Write** raise `FTPS:FILE_LOCK` when **Lock** is true and the file is already locked. **Delete** raises `FTPS:FILE_LOCK` when the file is locked by another operation in the app, for example a **Read** that is still in progress. The message is `File '<path>' is locked by another process` or `Could not lock file '<path>' because it’s already owned by another process`. For more information, see [Read](https://docs.mulesoft.com/ftps-connector/latest/ftps-documentation#Read), [Write](https://docs.mulesoft.com/ftps-connector/latest/ftps-documentation#Write), and [Delete](https://docs.mulesoft.com/ftps-connector/latest/ftps-documentation#Delete).
- If the **Directory** configured on the **On New or Updated File** source doesn’t exist, or the connector can’t enter it, the source fails at startup with `FTPS:ILLEGAL_PATH` and the message `Path '<directory>' doesn’t exist`. In 2.x this failure was a generic runtime error. For more information, see [On New or Updated File](https://docs.mulesoft.com/ftps-connector/latest/ftps-documentation#Listener).
- **Proxy host** (`host`) is now required in `ftps:http-tunnel-proxy` and `ftps:https-tunnel-proxy`. In 2.x it was optional with an empty default, and configurations that omit it now fail validation. **Proxy port** (`port`) defaults to `3128`. In Anypoint Studio and Anypoint Code Builder, the proxy settings are on the **Proxy** tab. For more information, see [Http Tunnel Proxy](https://docs.mulesoft.com/ftps-connector/latest/ftps-documentation#HttpTunnelProxy) and [Https Tunnel Proxy](https://docs.mulesoft.com/ftps-connector/latest/ftps-documentation#HttpsTunnelProxy).
- When an app is undeployed, the connector removes the Bouncy Castle security providers that its class loader registered. Providers registered by the runtime or by other apps are kept. For more information, see [Configure Bouncy Castle Libraries and Security Provider](https://docs.mulesoft.com/ftps-connector/latest/ftps-studio-configuration#bouncycastle).
- File attributes are now of type `com.mulesoft.connectors.ftps.api.ftp.FtpsFileAttributes`. DataWeave expressions that read attribute fields, such as `attributes.name`, `attributes.path`, `attributes.size`, and `attributes.timestamp`, work unchanged. File attributes that FTPS Connector 2.x serialized, for example into an object store, a VM queue, or a persistent queue, can’t be read by version 3.0. Process or clear that data before you upgrade. For more information, see [Ftps File Attributes](https://docs.mulesoft.com/ftps-connector/latest/ftps-documentation#FtpsFileAttributes).

For more information about how to upgrade, see [Upgrading and Migrating FTPS Connector to Version 3.0](https://docs.mulesoft.com/ftps-connector/latest/ftps-connector-upgrade-guide).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTP and HTTPS tunnel proxy transfers now use the TLS protocols and cipher suites from the control connection, and they honor <code>jdk.tls.client.protocols</code>. When the server’s passive address isn’t trusted, the data connection uses the control host.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19461823</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A connection is no longer reused after a file transfer that doesn’t complete.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24743636</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Bouncy Castle libraries <code>bcprov-jdk18on</code>, <code>bctls-jdk18on</code>, <code>bcpkix-jdk18on</code>, and <code>bcutil-jdk18on</code> are upgraded to version 1.87. Add all four libraries or none of them when the connector reuses TLS sessions through Bouncy Castle. For more information, see <a href="https://docs.mulesoft.com/ftps-connector/latest/ftps-studio-configuration#bouncycastle" class="xref page">Configure Bouncy Castle Libraries and Security Provider</a>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24927744</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-1-3)2.1.3

**October 8, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>jackson-databind</code> and <code>jackson-core</code> libraries are upgraded to version 2.22.3.</p>
</li>
<li>
<p>The <code>bouncycastle</code> libraries are upgraded to version 1.86.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24301295, W-24311562</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are removed to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>jsoup</code> library is removed to address the <code>CVE-2026-75140</code> security vulnerability.</p>
</li>
<li>
<p>The <code>log4j-core</code> library is removed to address the <code>sonatype-2026-006746</code> security vulnerability.</p>
</li>
<li>
<p>The <code>log4j-api</code> library is removed to address the <code>CVE-2026-49844</code> security vulnerability.</p>
</li>
<li>
<p>The <code>spring-context</code> library is removed.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24134338, W-24311562, W-23946849</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-1-2)2.1.2

**June 15, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>spring-framework</code> library is upgraded to version 5.3.39-spring-framework-5.3.45.</p>
</li>
<li>
<p>The <code>bouncycastle</code> library is upgraded to version 1.84.</p>
</li>
<li>
<p>The <code>log4j-core</code> library is upgraded to version 2.25.4.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22919701</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-1-1)2.1.1

**March 31, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>jsoup</code> library is upgraded to version 1.15.3.</p>
</li>
<li>
<p>The <code>log4j</code> library is upgraded to version 2.25.3.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21724760</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-1-0)2.1.0

**March 20, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This release includes general security fixes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20606878</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-0-5)2.0.5

**December 17, 2025**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The connector now gracefully handles the <code>MalformedServerReplyException: Truncated server reply: '550 '</code> error that some FTPS servers return during file existence checks and falls back to listing the parent directory to confirm the file’s existence.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20307018</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-0-4)2.0.4

**November 3, 2025**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>jsoup</code> library is upgraded to version 1.15.3 to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19578778</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-0-2)2.0.2

**February 5, 2025**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Bouncy Castle libraries are now forcefully set to be the top security provider to prevent the <code>NullPointerException</code> error from occurring during connection.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-17511814</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-0-1)2.0.1

**January 27, 2025**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>org.dom4j:dom4j</code> library is upgraded to version 2.1.3.</p>
</li>
<li>
<p>The <code>org.jsoup:jsoup</code> library is upgraded to version 1.14.2.</p>
</li>
<li>
<p>The <code>org.apache.logging.log4j:log4j-core</code> library is upgraded to version 2.17.1.</p>
</li>
<li>
<p>The <code>org.json:json</code> library is upgraded to version 20231013.</p>
</li>
<li>
<p>The <code>org.apache.avro:avro</code> library is upgraded to version 1.12.0.</p>
</li>
<li>
<p>The <code>org.yaml:snakeyaml</code> library is upgraded to version 2.0.</p>
</li>
<li>
<p>The <code>org.springframework:spring-context</code> library is upgraded to version 5.2.20.RELEASE.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14499139</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>List</strong> operation now works with a false value for a case-sensitive flag.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-17087833</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-0-0)2.0.0

**November 13, 2024**

### What’s New

- This connector is now compatible with Java 17.
- This connector is now FIPS 140-2 compliant.
- This connector no longer relies on reflection to reuse the SSL session from the command channel to data channels. Instead, it now supports SSL session resumption between the client and host using externally provided Bouncy Castle libraries, which you can add with the new **Required Libraries** field in the connection type. For more information, refer to [Configure Java JDK for Session Reuse](https://docs.mulesoft.com/ftps-connector/latest/ftps-studio-configuration#configure-java) and [Configure Bouncy Castle Libraries and Security Provider](https://docs.mulesoft.com/ftps-connector/latest/ftps-studio-configuration#bouncycastle). Because Bouncy Castle security providers are required for running FTPS on Java 17, all Mule applications within the same JVM must adhere to its stricter cryptographic policies. This includes enforcing modern key sizes, secure algorithms, and updated TLS configurations—affecting keystores, truststores, and all TLS-based connectors.
- The `mule-file-commons` module dependency is removed.
- The **List** operation now returns the file path instead of the file content.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#1-8-7)1.8.7

**October 10, 2024**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.2 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Updated the FTP Connector dependency to version 1.8.8.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16769250</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-8-6)1.8.6

**March 6, 2024**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.2 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Read</strong> operation now finds files that use some special characters while single-file listing.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14650859</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-8-5)1.8.5

**January 19, 2024**

### What’s New

- The Commons Net library is upgraded to version 3.8.0.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.2 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Read</strong> operation now finds files even if the single-file listing is not supported.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14150759</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-8-4)1.8.4

**July 11, 2023**

### What’s New

- The Commons IO library is upgraded to version 2.13.0.
- The SLF4J API library is upgraded to version 2.0.7.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.2 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>Read</strong> operation now takes less time to find files when the MLST command is not supported by a server.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13138208</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Commons IO library is upgraded to version 2.13.0 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13512345</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The SLF4J API library is upgraded to version 2.0.7 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13512345</p></td>
</tr>
</tbody>
</table>

## [](#1-8-3-deprecated)1.8.3 (Deprecated)

**June 13, 2023**

This version is deprecated. All of the features and fixed issues for this version are in version 1.8.4.

## [](#1-8-2-deprecated)1.8.2 (Deprecated)

**June 1, 2023**

This version is deprecated. All of the features and fixed issues for this version are in version 1.8.4.

## [](#1-8-1)1.8.1

**September 29, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.2 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FTPS Connector no longer adds a slash <code>/</code> in front of file name when there is no working directory specified.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11633034</p></td>
</tr>
</tbody>
</table>

## [](#1-8-0)1.8.0

**September 27, 2022**

### What’s New

- FTP Connector now supports an independent file system matcher that lists files following FTP RTF standards. Use the **Case sensitive** field to configure an external file system matcher as case sensitive or insensitive.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.2 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

## [](#1-7-1)1.7.1

**July 4, 2022**

### What’s New

- Upgraded versions of dependencies.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.2 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

## [](#1-7-0)1.7.0

**May 30, 2022**

### What’s New

- Added the **Proxy** parameter, which enables you to set the HTTP or HTTPS tunnel proxy in the FTPS Connector global configuration.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.2 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

## [](#1-6-5)1.6.5

**March 17, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.2 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Updated internal dependencies.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10857851</p></td>
</tr>
</tbody>
</table>

## [](#1-6-4)1.6.4

**June 28, 2021**

### [](#compatibility-20)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.2 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-16)Fixed Issues

Fixed a reconnection issue when a connectivity exception is raised during the poll event. (FTPC-75)

## [](#1-6-3)1.6.3

**June 9, 2021**

### [](#minimum-mule-version)Minimum Mule Version

**4.1.2**

### [](#fixed-issues-17)Fixed Issues

Fixed issue that caused the connector to fail when using TLS session resumption with concurrent sessions.

## [](#1-6-2)1.6.2

**June 8, 2020**

### [](#minimum-mule-version-2)Minimum Mule Version

**4.1.2**

### [](#fixed-issues-18)Fixed Issues

Fixed issue that prevented the connector from reading or writing data to FTPS server with session reuse enabled.

## [](#1-6-1)1.6.1

**January 24, 2020**

### [](#minimum-mule-version-3)Minimum Mule Version

**4.1.2**

### [](#fixed-issues-19)Fixed Issues

Fixed the issue that caused the connector’s `delete` operation, or any other operation that had the `lock` or `overwrite` flag set to `true`, to fail.

## [](#1-6-0)1.6.0

**January 10, 2020**

### [](#minimum-mule-version-4)Minimum Mule Version

**4.1.2**

### [](#features)Features

Added support to set the control encoding to use in the control channel with the remote server. This new parameter is located in the **Advanced** tab for any FTPS configuration dialog.

### [](#fixed-issues-20)Fixed Issues

- Fixed an issue where the Write operation was incorrectly throwing a `MULE:UNKNOWN` error instead of `FTPS:ILLEGAL_PATH`.
- Fixed an issue where the connector was showing an incorrect reply code when throwing an FTPS error.
- Fixed FTPS Listener so it is able to rename files on a POST action when `renameTo` is set but `moveTo` is left blank.
- Fixed a bug where the FTPS connection timeout was not working if it was set to a very low value.

## [](#1-5-1)1.5.1

**September 25, 2019**

### [](#minimum-mule-version-5)Minimum Mule Version

**4.1.2**

### [](#fixed-issues-21)Fixed Issues

- Fixed an issue where some servers required additional commands to encrypt the data channel when using implicit mode.

## [](#1-5-0)1.5.0

**September 4, 2019**

### [](#minimum-mule-version-6)Minimum Mule Version

**4.1.2**

### [](#features-2)Features

- The parameters **Updated in the last**, **Not updated in the last** and **Time unit** are added to the File Matcher, which enables you to have a List or Listener operation that filters files based on whether or not they have been updated in the specified time unit.
- Adds the option to configure FTP Remote Verification.
- The **Time between size check** setting prevents the connector from processing files while they are being written.

### [](#fixed-issues-22)Fixed Issues

- Fixed the issue where the read operation was taking more than one connection to read the file content.
- Fixed a bug that made the read operation fail for certain FTPS servers.
- Fixed a bug that caused the connector’s listener to skip a file due to a race condition. This happened when the polling frequency of the listener was low, the `autodelete` flag was true, there was a burst of files to process, and the processing of each file took longer than the polling frequency.
- Changed log level so that when failing to log out a connection the stack trace is not logged at `WARN` level.
- Fixed a regression that affected the use of `ftps:listener` without specifying a directory.

## [](#1-4-1)1.4.1

**April 22, 2019**

### [](#fixed-issues-23)Fixed Issues

- Fixed an issue that prevented reading files that had a space on its name.
- Improved FTPS Write operation performance when writing on remote servers.
- Fixed a bug that prevented the usage of the list operation on some FTPS server configurations.
- Fixed bug that made the list operation take too long when the listed directory contained a large number of files.
- Fixed bug that made the connector get stuck while reading files from a remote server, degrading performance.

## [](#1-4-0)1.4.0

**September 14, 2018**

### [](#features-3)Features

- The FTPS connector now lets you define FTPS Implicit or Explicit connections. In the latter, you can also define a CLEAR or PRIVATE Data Channel Protection level.

## [](#1-3-1)1.3.1

**July 12, 2018**

### [](#fixed-issues-24)Fixed Issues

- FtpFileAttributes throws NPE when FTPFile date is null. (MULE-15301)

**April 2018**

## [](#1-3-0)1.3.0

**April 24, 2018**

### [](#fixed-issues-25)Fixed Issues

- FTPS error message for untrusted certificates is unclear. (MULE-14931)

## [](#1-2-0)1.2.0

**April 3, 2018**

### [](#features-4)Features

Initial release.

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)