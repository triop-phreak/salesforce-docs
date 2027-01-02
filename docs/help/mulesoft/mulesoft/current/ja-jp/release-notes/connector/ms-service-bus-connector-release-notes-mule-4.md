---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a18645f940f04900e4e1a0f3afee458149f1b8851d88d71f5134dce80f50a45e
title: Microsoft Service Bus Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/ms-service-bus-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/ms-service-bus-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3fb8f42be12c88011df37d3608f27a0c6ad23c1f95dc0492a7448ee95f4b3db7
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Microsoft Service Bus Connector Release Notes

Support Category: [Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Microsoft Service Bus provides support for Microsoft Windows Service Bus (on-premises).

Guide: [Microsoft Service Bus Connector User Guide](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/)

To implement message integration scenarios with Microsoft Azure, use the [Microsoft Azure Service Bus Connector](https://docs.mulesoft.com/jp/release-notes/connector/azure-service-bus-connector-release-notes-mule-4).

## [](#3-0-0)3.0.0

**December 7, 2026**

### What’s New

- This connector is now compatible with Java 17 only.
- The connector now uses Jakarta JMS. Messaging goes through `mule-jms-client` 3.0.0, and that client provides connection caching. Qpid JMS stays on `javax.jms` and is wrapped by `mule-jms-javax-adapter` 1.0.2. Spring JMS is removed. **Max Connections** (`maxConnections`) is removed from every connection type. An app that still sets `maxConnections` fails XML validation. Remove `maxConnections` from the connection configuration. See [Shared Access Signature](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#config_shared-access-signature), [Username Password](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#config_username-password), and [Windows](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#config_windows).
- **Use Secure Hash** and **Id Expression** are now fields of **Message Identifier** on the **Listener** source **Redelivery Policy**. They are no longer fields of **Redelivery Policy** itself. See [Redelivery Policy](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#RedeliveryPolicy) and [Redelivery Policy Message Identifier](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#RedeliveryPolicyMessageIdentifier).
- The **Queues**, **Topics**, **Subscriptions**, and **Rules** operations follow the Atom `next` link and return every matching entity. In 2.x, these operations returned only the first page. Studio value providers that list queues, topics, subscriptions, and rules use the same paginated lists. If a page URL repeats, or if the list exceeds 100 pages, the connector raises `SERVICEBUS:REST_ERROR` and doesn’t return a partial list. On success, response attributes come from the last page. The connectivity test for **Shared Access Signature** and **Username Password** still reads only the first page of queues. See [Queues](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#queues), [Topics](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#topics), [Subscriptions](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#subscriptions), [Rules](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#rules), and [Response Attributes](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#ResponseAttributes).
- These changes affect only custom Java code that depends on the message attribute type. `ServiceBusJmsAttributes` now extends `AbstractJmsAttributes`. In 2.x, it extended `DefaultJmsAttributes`. The attribute fields are unchanged. See [Service Bus JMS Attributes](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#ServiceBusJmsAttributes).

For more information about how to upgrade, see [Upgrading and Migrating Microsoft Service Bus Connector to Version 3.0](https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-upgrade-migrate).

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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Service Bus REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2</p></td>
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
<p>When the <strong>Listener</strong> source receives a null error, it substitutes an error of type <code>MICROSOFT-SERVICE-BUS:UNKNOWN</code>. Error handling no longer fails because the error type is missing. See <a href="https://docs.mulesoft.com/microsoft-service-bus-connector/latest/ms-service-bus-connector-reference#listener" class="xref page">Listener</a>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12258140</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>qpid-jms-client</code> library is upgraded to version 0.61.0.</p>
</li>
<li>
<p>The <code>netty</code> library is upgraded to version 4.2.21.Final.</p>
</li>
<li>
<p>The <code>jackson-core</code> library is upgraded to version 2.23.0.</p>
</li>
<li>
<p>The <code>commons-lang3</code> library is upgraded to version 3.22.0.</p>
</li>
<li>
<p>The <code>slf4j-api</code> library is upgraded to version 2.0.16.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-25067770</p></td>
</tr>
</tbody>
</table>

## [](#2-2-10)2.2.10

**September 18, 2026**

### What’s New

- This release includes general security fixes.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Service Bus REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2</p></td>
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
<p>The <code>netty</code> library is upgraded to version 4.1.137.Final.</p>
</li>
<li>
<p>The <code>proton-j</code> library is upgraded to version 0.35.0.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24113998</p></td>
</tr>
</tbody>
</table>

## [](#2-2-9)2.2.9

**August 20, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime, use the connector version released immediately after this one.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Service Bus REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>netty</code> library is upgraded to version 4.1.136.Final to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23441720</p></td>
</tr>
</tbody>
</table>

## [](#2-2-8)2.2.8

**July 21, 2026**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Service Bus REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2</p></td>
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
<p>The <code>commons-io</code> library is upgraded to version 2.20.0.</p>
</li>
<li>
<p>The <code>commons-lang3</code> library is upgraded to version 3.20.0.</p>
</li>
<li>
<p>The <code>rome</code> library is upgraded to version 1.19.0.</p>
</li>
<li>
<p>The <code>netty</code> library is upgraded to version 4.1.135.Final.</p>
</li>
<li>
<p>The <code>azure-storage</code> library is upgraded to version 5.5.0.</p>
</li>
<li>
<p>The <code>jackson</code> library is upgraded to version 2.22.1.</p>
</li>
<li>
<p>The <code>guava</code> library is upgraded to version 32.1.3-jre.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20597761</p></td>
</tr>
</tbody>
</table>

## [](#2-2-7)2.2.7

**May 2, 2024**

### What’s New

- The connector is now compatible with Java 17.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Service Bus REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2</p></td>
</tr>
</tbody>
</table>

## [](#2-2-6)2.2.6

**February 7, 2024**

### What’s New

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Service Bus REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

 
| The netty-codec-http2 dependency is upgraded to version 4.1.100.Final to address a reported security vulnerability. | W-14462879. |
| --- | --- |

## [](#2-2-5)2.2.5

**September 21, 2023**

### What’s New

- The Guava library is upgraded from com.google.guava : guava : 23.6.1-jre to com.google.guava : guava : 32.0.1-jre.
- The Jackson Core library is upgraded from com.fasterxml.jackson.core:jackson-core:2.8.6 to com.fasterxml.jackson.core:jackson-core:2.15.2.
- The Netty Codec component is upgraded from library io.netty: netty-codec:4.1.50.Final to io.netty: netty-codec:4.1.94.Final.
- The Netty Handler component is upgraded from library io.netty: netty-handler:4.1.50.Final to io.netty: netty-handler:4.1.94.Final.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Service Bus REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The Guava library is upgraded from com.google.guava : guava : 23.6.1-jre to com.google.guava : guava : 32.0.1-jre.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13844872</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Jackson Core library is upgraded from com.fasterxml.jackson.core:jackson-core:2.8.6 to com.fasterxml.jackson.core:jackson-core:2.15.2.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13844857</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Netty Codec component is upgraded from library io.netty: netty-codec:4.1.50.Final to io.netty: netty-codec:4.1.94.Final.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13844837</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Netty Handler component is upgraded from library io.netty: netty-handler:4.1.50.Final to io.netty: netty-handler:4.1.94.Final.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13844841, W-13844878.</p></td>
</tr>
</tbody>
</table>

## [](#2-2-4)2.2.4

**May 27, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Azure Storage Client SDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">5.0.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Service Bus</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Windows Service Bus 1.1+</p></td>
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
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fixed reported security vulnerabilities by upgrading the spring-beans package from <code>org.springframework:spring-beans:5.2.21</code> to <code>org.springframework:spring-beans:5.2.22.</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11195302</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-2-3)2.2.3

**April 21, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Service Bus</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Windows Service Bus 1.1+</p></td>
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
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fixed reported security vulnerabilities by upgrading the spring-context package from <code>org.springframework:spring-context:4.3.17</code> to <code>org.springframework:spring-context:5.2.21.</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10996432</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-2-2)2.2.2

**July 23, 2021**

### [](#compatibility-9)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Service Bus</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Windows Service Bus 1.1+</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-9)Fixed Issues

- Fixed internal security vulnerabilities. (CONN-8587)

## [](#2-2-1)2.2.1

**September 2, 2020**

### [](#compatibility-10)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Service Bus</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Windows Service Bus 1.1+</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-10)Fixed Issues

Fixed a Null Pointer Exception that occurred when using the Raise error component with the Message listener in a flow. (SE-17315)

### [](#known-issues)Known Issues

- The JMS selector that previously filtered incoming messages is not supported by Microsoft Windows Service Bus Connector because it is not supported by Windows Service Bus.
- The `maxConnections` parameter is deprecated.

## [](#2-2-0)2.2.0

**July 27, 2020**

### [](#compatibility-11)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Service Bus</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Windows Service Bus 1.1+</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-11)Fixed Issues

Fixed reported security vulnerabilities. (CONN-6252,CONN-6253,CONN-6254)

### [](#known-issues-2)Known Issues

- The JMS selector that previously filtered incoming messages is not supported by Microsoft Windows Service Bus Connector because it is not supported by Windows Service Bus.
- The `maxConnections` parameter is deprecated

## [](#2-1-15)2.1.15

**May 29, 2020**

### [](#compatibility-12)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Service Bus</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Windows Service Bus 1.1+</p></td>
</tr>
</tbody>
</table>

## [](#2-1-14)2.1.14

**May 8, 2020**

### [](#compatibility-13)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Service Bus</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Windows Service Bus 1.1+</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-12)Fixed Issues

- An exception occurred when disposing an object. (SE-15278).

### [](#known-issues-3)Known Issues

- The JMS selector used to filter incoming messages is not supported by Microsoft Windows Service Bus Connector because it is not supported by Windows Service Bus.

## [](#2-1-13)2.1.13

**April 21, 2020**

### [](#compatibility-14)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Service Bus</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Windows Service Bus 1.1+</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-13)Fixed Issues

Fixed security vulnerabilities. (CONN-5680)

### [](#known-issues-4)Known Issues

- The JMS selector used to filter incoming messages is not supported by Microsoft Windows Service Bus Connector because it is not supported by Windows Service Bus.

## [](#2-1-12)2.1.12

**March 9, 2020**

### [](#compatibility-15)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Service Bus</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Windows Service Bus 1.1+</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-14)Fixed Issues

Mule 4.2.2 on-premises did not clear out metaspace when redeploying an application. (SE-14929)

### [](#known-issues-5)Known Issues

- The JMS selector used to filter incoming messages is not supported by Microsoft Windows Service Bus Connector because it is not supported by Windows Service Bus.

## [](#2-1-11)2.1.11

**February 28, 2020**

### [](#compatibility-16)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Service Bus</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Windows Service Bus 1.1+</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-15)Fixed Issues

The exposed SharedAccessSignatureProvider interface was fixed to allow the implementation of a SAS Token Provider. (SE-14685)

### [](#known-issues-6)Known Issues

- The JMS selector used to filter incoming messages is not supported by Microsoft Windows Service Bus Connector because it is not supported by Windows Service Bus.

## [](#2-1-10)2.1.10

**January 20, 2020**

### [](#compatibility-17)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Service Bus</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Windows Service Bus 1.1+</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-16)Fixed Issues

- Fixed the isssue in which a reconnection error occurred after producer inactivity. (SE-14544)

## [](#2-1-9)2.1.9

**January 9, 2020**

### [](#compatibility-18)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Service Bus</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Windows Service Bus 1.1+</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-17)Fixed Issues

- Consumer error after redeploying an app is now fixed. (SE-14336)

## [](#2-1-8)2.1.8

**December 10, 2019**

### [](#compatibility-19)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Service Bus</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Windows Service Bus 1.1+</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-18)Fixed Issues

- Fixed the unauthorized user error when using a SAS connection issue. (SE-14174)

## [](#2-1-7)2.1.7

**November 11, 2019**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Service Bus</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Windows Service Bus 1.1+</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-19)Fixed Issues

- Fixed reconnection errors in a message producer. Previously, when using a cached producer, if a ConnectionException occurred, the connector tried to reconnect with the same state instead of re-establishing the connection. (CONN-4032)

## [](#2-1-6)2.1.6

**November 5, 2019**

### [](#compatibility-21)Compatibility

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
</tbody>
</table>

### [](#fixed-issues-20)Fixed Issues

- Added specific error types for JMS exceptions. The connector now throws SERVICEBUS:PUBLISHING, SERVICEBUS:ILLEGAL\_BODY, SERVICEBUS:DESTINATION\_NOT\_FOUND, or SERVICEBUS:SECURITY, depending on the case. (SE-13674)

## [](#2-1-5)2.1.5

**October 30, 2019**

### [](#compatibility-22)Compatibility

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
</tbody>
</table>

### [](#fixed-issues-21)Fixed Issues

- Improved connection exception handling. (SE-13581)
- Added **Queue Prefetch** parameter in Advanced connection to limit the consumer buffer. (SE-13618)

## [](#2-1-4)2.1.4

**October 16, 2019**

### [](#compatibility-23)Compatibility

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
</tbody>
</table>

### [](#fixed-issues-22)Fixed Issues

- Fixed a typo in a logged message.

## [](#2-1-3)2.1.3

**October 16, 2019**

### [](#compatibility-24)Compatibility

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
</tbody>
</table>

### [](#fixed-issues-23)Fixed Issues

- Improved logging for send operations. (SE-13581)

## [](#2-1-2)2.1.2

**August 29, 2019**

### [](#compatibility-25)Compatibility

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
</tbody>
</table>

### [](#fixed-issues-24)Fixed Issues

- Fixed delivery delay functionality for send operations. (SE-12892)

## [](#2-1-1)2.1.1

**June 19, 2019**

### [](#compatibility-26)Compatibility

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
</tbody>
</table>

### [](#features)Features

- JMS 2.0 shared subscription - Added support for having multiple consumers subscribe to a single topic. This functionality distributes the topic’s message load among all subscribers.

## [](#2-1-0)2.1.0

**April 16, 2019**

### [](#compatibility-27)Compatibility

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
</tbody>
</table>

### [](#features-2)Features

- Redelivery policy options (maximum redeliveries and outcome) were added to the connector’s configuration.

### [](#fixed-issues-25)Fixed Issues

- When dealing with manual ACK, if the flow failed with an error, the message could be reprocessed indefinitely. This is now fixed by the addition of the **Redelivery Policy** configuration.

### [](#known-issues-7)Known Issues

- Automatic completion of queue/topic names, subscriptions and rules may not work in Design Center.
- Under some scenarios, users can get an `InterruptedException` error on the Mule app startup. This does not affect the proper operation. To get rid of this message, check the **Skip Connectivity Test** checkbox in the connector’s configuration.

## [](#2-0-3)2.0.3

**February 22, 2019**

### [](#compatibility-28)Compatibility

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
</tbody>
</table>

### [](#fixed-issues-26)Fixed Issues

- Connection leaks were fixed.
- The connector would stop receiving messages when the flow threw an error. This was fixed.

### [](#known-issues-8)Known Issues

- Automatic completion of queue and topic names, subscriptions, and rules may not work in Design Center.

## [](#2-0-2)2.0.2

**December 5, 2018**

### [](#compatibility-29)Compatibility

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
</tbody>
</table>

### [](#fixed-issues-27)Fixed Issues

- Previously, the connector leaked connections while publishing a message to a topic using the default caching strategy. The connector uses one or two JMS connections based on the configuration.

### [](#known-issues-9)Known Issues

- Automatic completion of queue or topic names, subscriptions, and rules may not work in Design Center.
- In Design Center, the Live View feature does not work for most operations. In addition to this, the application log may be flooded with several `Could not serialize object` errors.

## [](#2-0-1)2.0.1

**October 23, 2018**

### [](#compatibility-30)Compatibility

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
</tbody>
</table>

### [](#fixed-issues-28)Fixed Issues

- Manual ACK not working - Previously, when attempting to do a manual acknowledge of a message, the connector would lock the flow. This was now fixed, and doing this works as expected.

### [](#known-issues-10)Known Issues

- Automatic completion of queue and topic names, subscriptions and rules may not work in Design Center.
- In Design Center, the Live View feature will not work for most operations. In addition to this, the application log may be flooded with several `Could not serialize object` errors.
- The connector leaks connections while publishing a message to a topic using the default caching strategy. As a workaround, configure the connector to disable the caching strategy.

## [](#2-0-0)2.0.0

**May 28, 2018**

### [](#compatibility-31)Compatibility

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
</tbody>
</table>

### [](#features-3)Features

- Added support for Mule 4.

### [](#known-issues-11)Known Issues

- Automatic completion of queue and topic names, subscriptions, and rules may not work in Design Center.
- In Design Center, the Live View feature does not work for most operations. In addition to this, the application log may be flooded with several `Could not serialize object` errors.
- The connector leaks connections while publishing a message to a topic using the default caching strategy. As a workaround, configure the connector to disable the caching strategy.

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)