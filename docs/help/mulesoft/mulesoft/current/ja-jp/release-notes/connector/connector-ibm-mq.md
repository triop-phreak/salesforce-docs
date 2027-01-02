---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 04b485a6ee7c729325a77a0c6568098baa7b67e774cce0193221d76f95cd408c
title: IBM MQ Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/connector-ibm-mq.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/connector-ibm-mq
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f432d2ece978d5f03bdefb2dcebda0f7b944d8b9d247afadd827c8b617e91bcc
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# IBM MQ Connector Release Notes

Support Category: [Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for IBM MQ (IBM MQ Connector) enables an app to do messaging to a IBM MQ Broker using the IBM MQ JMS implementation.

Guide: [IBM MQ Connector User Guide](https://docs.mulesoft.com/ibm-mq-connector/latest/)

## [](#3-0-0)3.0.0

**December 9, 2026**

### What’s New

- Spring is removed from this connector. Connection caching uses the Mule JMS client 3.0.0 connection factory. An application that uses Spring classes previously supplied by this connector must add Spring to the application. See [Configure Connections Caching](https://docs.mulesoft.com/ibm-mq-connector/latest/#configure-connections-caching).
- Caching, **Client ID** handling, and session recovery continue to work with the Spring-free Mule JMS client. See [Identify the Connection Client](https://docs.mulesoft.com/ibm-mq-connector/latest/#client-id) and [Configure Connections Caching](https://docs.mulesoft.com/ibm-mq-connector/latest/#session-cache-recovery).

For more information about how to upgrade, see [Upgrading and Migrating IBM MQ Connector to Version 3.x](https://docs.mulesoft.com/ibm-mq-connector/latest/ibm-mq-connector-upgrade-migrate).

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.10 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.2.x and later (for full TLS 1.3 support)</p></td>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>guava</code> library is upgraded to version 33.8.0-jre to address CVE-2026-118042.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24779276</p></td>
</tr>
</tbody>
</table>

## [](#2-0-1)2.0.1

**October 13, 2026**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.10 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.2.x and later (for full TLS 1.3 support)</p></td>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>JMSCC0111</code> errors no longer occur when a <strong>Client ID</strong> is configured and connection caching is enabled for the <strong>IBM MQ Connection</strong> or the <strong>IBM MQ XA Connection</strong>. The client ID is now applied to the cached connection only, instead of the cached connection and the IBM MQ connection factory.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14100275</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Publishing to a full queue now raises an <code>IBM-MQ:PUBLISHING</code> error for <code>MQRC_Q_FULL</code> (2053), instead of treating the error as a lost connection and reconnecting, when the app uses the legacy IBM MQ client library (<code>com.ibm.mq.allclient</code>).</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24012864</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The Spring Framework libraries <code>spring-jms</code>, <code>spring-core</code>, <code>spring-beans</code>, <code>spring-context</code>, <code>spring-expression</code>, and <code>spring-messaging</code> are upgraded to version 6.2.19.</p>
</li>
<li>
<p>The <code>slf4j-api</code> and <code>jcl-over-slf4j</code> libraries are upgraded to version 2.0.20.</p>
</li>
<li>
<p>The <code>commons-codec</code> library is upgraded to version 1.22.1.</p>
</li>
<li>
<p>The <code>guava</code> library is upgraded to version 33.7.2-jre.</p>
</li>
<li>
<p>The <code>c3p0</code> library is upgraded to version 0.14.2.</p>
</li>
<li>
<p>The <code>mchange-commons-java</code> library is upgraded to version 0.6.0.</p>
</li>
<li>
<p>The ActiveMQ client library is upgraded to version 6.3.2.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24311628, W-24012864, W-24137088</p></td>
</tr>
</tbody>
</table>

## [](#2-0-0)2.0.0

**August 3, 2026**

### What’s New

- This connector is now compatible with Java 17 only.
- This connector uses the Jakarta Messaging (`jakarta.jms`) namespace, instead of `javax.jms`. The recommended IBM MQ client library is now `com.ibm.mq.jakarta.client` 9.4.5.1, instead of `com.ibm.mq.allclient`. If your app supplies the `com.ibm.mq.allclient` library, the connector wraps it to expose a `jakarta.jms` connection factory for backward compatibility only. See [Support for the Legacy javax.jms Client Library](https://docs.mulesoft.com/ibm-mq-connector/latest/#javax-client-library).
- The `enableXa` attribute is removed from the connection configuration.
- The connector provides separate connection types for XA and non-XA transactions. You can now select the new **IBM MQ XA Connection** type in the **IBM MQ Config** window. This new connection type replaces the previous `enableXa` attribute on a single connection. The existing **IBM MQ Connection** type is now used only for non-XA scenarios. See [Handling Transactions in IBM MQ](https://docs.mulesoft.com/ibm-mq-connector/latest/ibm-mq-transactions).
- The connection element is renamed from `<ibm-mq:connection>` to `<ibm-mq:ibm-mq-connection>`. Apps that use the previous element name or the `enableXa` attribute don’t start until you update the configuration. See [Upgrading and Migrating IBM MQ Connector to Version 2.x](https://docs.mulesoft.com/ibm-mq-connector/latest/ibm-mq-connector-upgrade-migrate).
- The **XA connection pool** configuration (**Min Pool Size**, **Max Pool Size**, and **Max Idle Seconds**) applies only to the **IBM MQ XA Connection** type.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.10 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.2.x and later (for full TLS 1.3 support)</p></td>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>jakarta.jms-api</code> library is upgraded to version 3.1.0, replacing <code>javax.jms-api</code>.</p>
</li>
<li>
<p>The IBM MQ client library is upgraded to <code>com.ibm.mq.jakarta.client</code> version 9.4.5.1.</p>
</li>
<li>
<p>The Spring framework is upgraded to version 6.2.19.</p>
</li>
<li>
<p>The Mule JMS client library is upgraded to version 2.0.1.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21756343</p></td>
</tr>
</tbody>
</table>

## [](#1-9-2)1.9.2

**December 11, 2026**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.2.x and later (for full TLS 1.3 support)</p></td>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>On New Message</strong> source now reconnects after an <code>MQRC_CONNECTION_BROKEN</code> (2009) error when the source and a <strong>Publish</strong> operation share one IBM MQ configuration, instead of remaining blocked until the application is restarted.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24275206</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>c3p0</code> library is upgraded to version 0.15.1.</p>
</li>
<li>
<p>The <code>mchange-commons-java</code> library is upgraded to version 0.7.1.</p>
</li>
<li>
<p>The <code>grizzly-http</code>, <code>grizzly-http-server</code>, <code>grizzly-framework</code>, <code>grizzly-websockets</code>, and <code>grizzly-connection-pool</code> libraries are upgraded to version 5.0.3.</p>
</li>
<li>
<p>The <code>commons-lang3</code> library is upgraded to version 3.22.0.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-3300013</p></td>
</tr>
</tbody>
</table>

## [](#1-9-1)1.9.1

**November 16, 2026**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.2.x and later (for full TLS 1.3 support)</p></td>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>On New Message</strong> source now reconnects when the connection closes again after a successful reconnect.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24373921</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The connector now creates a JMS session when the connection cache is inactive, instead of failing with <code>Failed to retrieve or create a valid session</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20892949</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>JMSCC0111</code> errors no longer occur when <strong>Client ID</strong> is configured and connection caching is enabled. The client ID is now applied to the cached connection only, instead of the cached connection and the IBM MQ connection factory.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14100275</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>guava</code> library is upgraded to version 33.8.0-jre to address <code>CVE-2026-118042</code>.</p>
</li>
<li>
<p>The <code>commons-codec</code> library is upgraded to version 1.23.0.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24779276</p></td>
</tr>
</tbody>
</table>

## [](#1-9-0)1.9.0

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.2.x and later (for full TLS 1.3 support)</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>On New Message</strong> source no longer leaks inactivity monitoring threads during reconnection cycles. The connector now cancels stale monitoring tasks before starting new ones, preventing thread accumulation and high resource usage.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22394423</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The connector now logs <code>NullPointerException</code> errors that occur during message listener teardown as <code>WARN</code> instead of <code>ERROR</code>. This prevents unnecessary operator escalations for exceptions that do not impact application functionality.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21191825</p></td>
</tr>
</tbody>
</table>

## [](#1-8-3)1.8.3

**May 8, 2026**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.2.x and later (for full TLS 1.3 support)</p></td>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>grizzly-http</code>, <code>grizzly-http-server</code>, <code>grizzly-framework</code>, <code>grizzly-websockets</code>, and <code>grizzly-connection-pool</code> libraries are upgraded to version 2.4.4.</p>
</li>
<li>
<p>The <code>grizzly-http-client</code> library is upgraded to version 1.16.</p>
</li>
<li>
<p>The <code>quartz</code> library is upgraded to version 2.3.2.</p>
</li>
<li>
<p>The <code>c3p0</code> library is upgraded to version 0.10.2.</p>
</li>
<li>
<p>The <code>mchange-commons-java</code> library is upgraded to version 0.3.2.</p>
</li>
<li>
<p>The <code>guava</code> library is upgraded to version 33.4.8-jre.</p>
</li>
<li>
<p>The <code>commons-io</code> library is upgraded to version 2.18.0.</p>
</li>
<li>
<p>The <code>commons-text</code> library is upgraded to version 1.14.0.</p>
</li>
<li>
<p>The <code>commons-lang3</code> library is upgraded to version 3.18.0.</p>
</li>
<li>
<p>The <code>javax.mail</code> library is upgraded to version 1.4.7.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22376257</p></td>
</tr>
</tbody>
</table>

## [](#1-8-2)1.8.2

**April 13, 2026**

### What’s New

- The connector now supports Automatic Application Balancing in IBM MQ Uniform Clusters with the new **Client Reconnect Options** and **Client Reconnect Timeout** fields. When configured with a Connection Name List or CCDT, the connector enables dynamic client connection rebalancing across Queue Managers, allowing applications to automatically reconnect to available queue managers in the cluster. See [IBM MQ Connector Reference - Client](https://docs.mulesoft.com/ibm-mq-connector/latest/ibm-mq-xml-ref#client).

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.2.x and later (for full TLS 1.3 support)</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>Publish</strong> operation no longer treats queue-full errors as connection errors, which previously caused unnecessary connection resets and flow hangs. The connector now throws the <code>IBM-MQ:PUBLISHING</code> error for queue-full conditions, enabling reliable error handling without disrupting the connection.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20427004</p></td>
</tr>
</tbody>
</table>

## [](#1-8-1)1.8.1

**January 24, 2026**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.2.x and later (for full TLS 1.3 support)</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>On New Message</strong> source now supports the <strong>Inactivity Timeout Minutes</strong> field, which allows the source to reconnect automatically if no message is received within the specified period. The default value is 0.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20609348</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>commons-lang3</code> dependency is upgraded to version 3.18.0 to address CVE-2025-48924.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21054728</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>MQRC_DATA_LENGTH_ERROR (2010)</code> is now treated as non-recoverable, so the connector stops retrying and surfaces the terminal validation failure.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18834134</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ Connector now converts MQJMS2007 errors to <code>ConnectionException</code> so the <strong>Publish</strong> and <strong>Publish consume</strong> operations reconnect automatically.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20527836</p></td>
</tr>
</tbody>
</table>

## [](#1-8-0)1.8.0

**December 3, 2025**

### What’s New

- This connector now supports TLS 1.3 cipher suites as defined in RFC 8446, enabling secure channel negotiation using modern cryptographic protocols. Both IBM and Oracle JDKs implement TLS 1.3 cipher suites using standardized names, providing a unified configuration model across different runtime environments.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9.2.x and later (for full TLS 1.3 support)</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">MUnit tests no longer fail with HTTP 404 errors when deleting queues via the IBM MQ REST API while using the Netty HTTP service. Tests now properly stop listener flows and wait for connection cleanup to complete before proceeding with queue deletion.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20083097</p></td>
</tr>
</tbody>
</table>

## [](#1-7-8)1.7.8

**September 17, 2025**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>Publish</strong> operation now supports the <code>ADMIN.QUEUE</code> destination, which allows you to refresh the connection or reconnect listeners at runtime. This is useful for maintenance or error recovery without stopping the Mule application.
For more information, see <a href="https://docs.mulesoft.com/ibm-mq-connector/latest/ibm-mq-connection-refresh" class="xref page">Configure ADMIN.QUEUE to Refresh Connections</a>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17295817, W-18756149, W-19024281</p></td>
</tr>
</tbody>
</table>

## [](#1-7-7)1.7.7

**July 15, 2025**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">In IBM MQ 1.7.4, memory leak issues were resolved for Mule runtime versions running on Java 8. However, Mule runtime versions running on Java 11 or 17 used reflection, which caused <code>IllegalAccessException</code> errors. These are resolved now, and the connector no longer experiences memory leaks or reflection-related errors on Java 11 or 17.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18591182</p></td>
</tr>
</tbody>
</table>

## [](#1-7-6)1.7.6

**May 28, 2025**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>mule-jms-client</code> dependency is upgraded to 1.13.24.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17156082</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection issues no longer occur when you use a connection list with the connector.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17156082</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection issues no longer occur when you use the <strong>Publish Consume</strong> operation.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17780005</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Memory leaks no longer occur in <code>JmsListener</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17967138</p></td>
</tr>
</tbody>
</table>

## [](#1-7-5)1.7.5

**March 21, 2025**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ Connector now contains patched Spring 5.x to fix security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17968742</p></td>
</tr>
</tbody>
</table>

## [](#1-7-4)1.7.4

**March 3, 2025**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">A <code>NullPointerException</code> error no longer occurs when stopping the JMS connection resource.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16504615</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">There are no longer memory leaks caused by the Thread Context Class Loader (TCCL) of the <code>JMSCCThreadPoolMaster</code> ThreadGroup.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13521498, W-13521848</p></td>
</tr>
</tbody>
</table>

## [](#1-7-3)1.7.3

**February 21, 2025**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ Connector now automatically attempts to reconnect for the <strong>Publish</strong>, <strong>Publish consume</strong>, and <strong>Consume</strong> operations after a connection is lost.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15854054, W-17584793</p></td>
</tr>
</tbody>
</table>

## [](#1-7-2)1.7.2

**November 14, 2024**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>org.apache.commons:commons-lang3</code> library is upgraded to version 3.17.0.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17024625</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>org.apache.commons:commons-io</code> library is upgraded to version 2.17.0.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17024625</p></td>
</tr>
</tbody>
</table>

## [](#1-7-1)1.7.1

**August 15, 2024**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The connector now attempts to reconnect when the <code>JMSWMQ0018</code> error occurs in the <strong>Publish</strong> operation.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15829872</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The connector now throws all <code>JMSException</code> errors in the <strong>Publish</strong> operation.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16146401</p></td>
</tr>
</tbody>
</table>

## [](#1-7-0)1.7.0

**April 18, 2024**

### What’s New

- This connector is now FIPS 140-2 compliant.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
</tr>
</tbody>
</table>

## [](#1-6-24)1.6.24

**March 19, 2024**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The IBM MQ Connector no longer fails with <code>NoSuchFieldException</code> when an XA transaction exception occurs.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12099940</p></td>
</tr>
</tbody>
</table>

## [](#1-6-23)1.6.23

**January 30, 2024**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The IBM MQ Connector now attempts to reconnect when MQRC_HOST_NOT_AVAILABLE or MQRC_CONNECTION_BROKEN errors occur.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14451111</p></td>
</tr>
</tbody>
</table>

## [](#1-6-22)1.6.22

**January 5, 2024**

### What’s New

- This connector is now compatible with Java 17.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
</tr>
</tbody>
</table>

## [](#1-6-21)1.6.21

**November 7, 2023**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The IBM MQ Connector no longer fails when the application is redeployed within a domain connection. The runtime version configuration must be upgraded to 4.3.0-20231026 or 4.4.0-20231026 or later.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12388528</p></td>
</tr>
</tbody>
</table>

## [](#1-6-20)1.6.20

**August 10, 2023**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Bumped org.springframework:spring-jms to version 5.3.29 to address security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13830571</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Bumped commons-io:commons-io to version 2.13.0 to address security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13830571</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Bumped org.apache.commons:commons-lang3 to version 3.13.0 to address security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13830571</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Bumped io.qameta.allure:allure-junit4 to version 2.23.0 to address security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13830571</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Bumped org.apache.maven.plugins:maven-surefire-plugin to version 3.1.2 to address security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13830571</p></td>
</tr>
</tbody>
</table>

## [](#1-6-19)1.6.19

**April 05, 2023**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Bumped spring-jms to version 5.3.26 at JMS Connector to address vulerabilities for spring-jms lower versions.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12950397</p></td>
</tr>
</tbody>
</table>

## [](#1-6-18)1.6.18

**March 23, 2023**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The IBM MQ Connector now avoids thread leaks on disconnections.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12350716</p></td>
</tr>
</tbody>
</table>

## [](#1-6-17)1.6.17

**January 19, 2023**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The IBM MQ Connector <strong>Publish</strong> operation no longer fails when a connectivity error occurs.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12189382</p></td>
</tr>
</tbody>
</table>

## [](#1-6-16)1.6.16

**November 4, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ Connector now avoids thread leaks in the IBM driver thread workers.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12003685</p></td>
</tr>
</tbody>
</table>

## [](#1-6-15)1.6.15

**October 6, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Update of dependencies.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11861100</p></td>
</tr>
</tbody>
</table>

## [](#1-6-14)1.6.14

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ Connector no longer gets stuck when stopping a source that was processing messsages.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11476953</p></td>
</tr>
</tbody>
</table>

## [](#1-6-13)1.6.13

**July 7, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The CCSID property of the connection provider now works correctly when configured.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10583435</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Intermittent IBM MQ messages no longer error out with unprintable characters shown in messages written to the backout queue.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11337787</p></td>
</tr>
</tbody>
</table>

## [](#1-6-12)1.6.12

**June 29, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Updated visually in Anypoint Studio <code>CSS ID</code> field to <code>CCS ID</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11267520</p></td>
</tr>
</tbody>
</table>

## [](#1-6-11)1.6.11

**June 8, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Bumped spring-jms to version 5.3.20 at JMS Connector to address vulerabilities for spring-jms lower versions.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11157721</p></td>
</tr>
</tbody>
</table>

## [](#1-6-10)1.6.10

**Jan 27, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed internal tests.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IMC-53</p></td>
</tr>
</tbody>
</table>

## [](#1-6-9)1.6.9

**Jan 20, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed Bitronix errors when a TransactionException occurs.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JMSCLI-26</p></td>
</tr>
</tbody>
</table>

## [](#1-6-8)1.6.8

**October 26, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed a source reconnection issue when working with XA transactions.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IMC-97</p></td>
</tr>
</tbody>
</table>

## [](#1-6-7)1.6.7

**August 20, 2021**

### What’s New

- Optimized the connector to improve its overall stability and performance. (IMC-93)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
</tr>
</tbody>
</table>

## [](#1-6-6)1.6.6

**May 6, 2021**

### [](#compatibility-38)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBM MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 9</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-35)Fixed Issues

- A thread leaked when connections were validated on Mule runtime. (JMSCLI-20)
- Connections did not recover when the Broker Queue Manager was restarted while publishing, in the context of an XA transaction. (JMSCLI-21)

## [](#1-6-5)1.6.5

**April 21, 2021**

### [](#fixed-issues-36)Fixed Issues

- IBM MQ Connector did not forward messages to the configured backout or dead letter queue when the message processing failed during the XA transaction (JMSCLI-19).

## [](#1-6-4)1.6.4

**March 1, 2021**

### [](#fixed-issues-37)Fixed Issues

- Fixed an issue that generated contention and affected the concurrency in the Publish Consume operation (JMSCLI-14).

## [](#1-6-3)1.6.3

**November 17, 2020**

### [](#fixed-issues-38)Fixed Issues

- Fixed an issue that blocked listener threads when calling the recover-session twice (JMSCLI-9).

## [](#1-6-2)1.6.2

**October 21, 2020**

### [](#fixed-issues-39)Fixed Issues

- Fixed an issue in which IBM MQ Connector caused a connection leak when using dynamic configurations (IMC-73).
- Added a timeout verification to prevent connections from hanging indefinitely (JMSCLI-6).

## [](#1-6-1)1.6.1

**June 16, 2020**

### [](#fixed-issues-40)Fixed Issues

Deadlock on stopping apps with on flight messages in WMQ listeners. (IMC-70)

## [](#1-6-0)1.6.0

**June 5, 2020**

### [](#new-features)New Features

Added support to avoid automatic reply when the inbound message contains a ReplyTo header. (IMC-68)

## [](#1-5-9)1.5.9

**May 4, 2020**

### [](#fixed-issues-41)Fixed Issues

Fixed issue that caused sessions to fail to close in cases where the listener was set to a nonexistent queue. (MULE-18377)

## [](#1-5-8)1.5.8

**May 4, 2020**

### [](#fixed-issues-42)Fixed Issues

Fixed issue that caused IBM MQ Connector to trigger a `MULE:UNKNOWN` error instead of `IBM-MQ:PUBLISHING` (EE-7323).

## [](#1-5-7)1.5.7

**April 13, 2020**

### [](#fixed-issues-43)Fixed Issues

Fixed issue that caused IBM MQ Connector to fail to reconnect to all queues after stopping and starting the channel (EE-7282).

## [](#1-5-6)1.5.6

**March 30, 2020**

### [](#fixed-issues-44)Fixed Issues

IBM MQ uses the JMS API to get the correlation ID in the publish-consume operation (EE-7270).

## [](#1-5-5)1.5.5

**February 28, 2020**

### [](#fixed-issues-45)Fixed Issues

Made changes so that IBM MQ operations should be blocking due to requirements in the IBM MQ driver (EE-7235).

IBM MQ driver does not reestablish connections correctly (EE-7253).

## [](#1-5-4)1.5.4

**February 12, 2020**

### [](#fixed-issues-46)Fixed Issues

The issue that caused mishandling of the correlation ID in MQ with a non JMS compliant target client in a publish-consume operation is fixed (EE-7214).

## [](#1-5-3)1.5.3

**November 27, 2019**

### [](#fixed-issues-47)Fixed Issues

The issue where reconnection failed after stopping and restarting the Server Connection Channel is fixed (EE-7253).

## [](#1-5-2)1.5.2

**October 1, 2019**

### [](#fixed-issues-48)Fixed Issues

- IBM MQ Connector fails to recover after connection error.
- IBM MQ Connector is retrying with old session, which resulted in message loss when the message was sent with a `Reply To` header.
- Upgrade mule-extensions-patent, mule-core-modules-parent, and mule-ee-core-modules-parent to 1.1.6 (MULE-17121).

## [](#1-5-1)1.5.1

**June 25, 2019**

### [](#fixed-issues-49)Fixed Issues

IBM MQ messages are going into uncommitted state.

## [](#1-5-0)1.5.0

**June 13, 2019**

### [](#new-features-2)New Features

Added support for different [request reply patterns](https://docs.mulesoft.com/ibm-mq-connector/latest/ibm-mq-publish-consume) for the **Publish Consume** and **Listener** operations.

## [](#1-4-1)1.4.1

**June 12, 2019**

### [](#fixed-issues-50)Fixed Issues

- The Consume operation didn’t roll back correctly on XA transactions. (MULE-16969)
- Bridge scenario with XA hangs in some cases.

## [](#1-4-0)1.4.0

**May 29, 2019**

### [](#new-features-3)New Features

- Make XA Connection pool configurable.
- Fixed issue with Publish Consume Operation leaking connections.

## [](#1-3-0)1.3.0

**May 27, 2019**

### [](#new-features-4)New Features

Fixed issue with XA transactions on reconnection scenarios.

## [](#1-2-6)1.2.6

**April 30, 2019**

### [](#new-features-5)New Features

Fixed reconnection issues when using session caching.

## [](#1-2-5)1.2.5

**April 26, 2019**

### [](#new-features-6)New Features

- Connector now implements its own reconnection logic.
- Custom way of cleaning consumer’s listeners.

## [](#1-2-4)1.2.4

**April 4, 2019**

### [](#new-features-7)New Features

Clean up the IBM MQ exception listener states so that they are now done silently.

## [](#1-2-3)1.2.3

**March 29, 2019**

### [](#new-features-8)New Features

- Fixed reconnection issue when Queue Manager is shutdown while handling REPLY\_TO.
- Fixed IBM MQ Client unhandled exception when cleaning a consumer’s message listener.
- Cleanup of IBM MQ exception listener state, when a cached connection is not cleaned up.

## [](#1-2-2)1.2.2

**March 19, 2019**

### [](#new-features-9)New Features

Fixed a bug that prevented the reconnection strategy to be triggered in the publish operation.

## [](#1-2-1)1.2.1

**February 22, 2019**

### [](#new-features-10)New Features

Fixed a bug with the MQ Listener using Transactional Action Begin that stopped messages from being processed.

## [](#1-2-0)1.2.0

**February 5, 2019**

### [](#new-features-11)New Features

Out of the box support for TLS/SSL configurations.

## [](#1-1-2)1.1.2

**January 14, 2019**

### [](#new-features-12)New Features

Fixed connection leaks. These leaks could happen when a Publish action failed internally or when doing an automatic ReplyTo when using the "On New Message" source.

## [](#1-1-1)1.1.1

**November 7, 2018**

### [](#new-features-13)New Features

Fixed issue that prevented the connector from setting a Client ID, required for durable subscriptions.

### [](#fixed-issues-51)Fixed Issues

Unable to set the Client ID on an IBM MQ Connection.

## [](#1-1-0)1.1.0

**October 26, 2018**

### [](#new-features-14)New Features

- Fixed issue that prevented correct execution when using XA Transactions.
- Message Listener can be configured to propagate the correlation ID when doing a reply.

### [](#fixed-issues-52)Fixed Issues

XA Transaction is not working for IBM MQ Connector.

## [](#1-0-0)1.0.0

**June 29, 2018**

### [](#features-and-enhancements)Features and Enhancements

Release of IBM MQ Connector, which supports consuming and publishing messages through the JMS API.

### [](#mule-version)Mule Version

Mule 4.1.1

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)